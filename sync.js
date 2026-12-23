const LiftSync = (() => {
  function stable(x) {
    if (Array.isArray(x)) return x.map(stable);
    if (x && typeof x==='object') return Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])]));
    return x;
  }
  function merge(state, rows, uid) {
    const local=new Map(), remote=new Map();
    function add(map,key,payload){
      if(payload.unit!==state.unit) throw Error('Match weight units before syncing.');
      const s=payload.session;
      if(!Number.isSafeInteger(s.id)||String(s.id)!==key||map.has(key)) throw Error('Invalid or duplicate workout ID.');
      map.set(key,payload);
    }
    for(const s of state.sessions) add(local,String(s.id),{unit:state.unit,session:s});
    for(const r of rows){
      if(r.user_id!==uid) throw Error('Account mismatch.');
      add(remote,r.workout_id,r.payload);
    }
    // Cloud rows are insert-only. An edited workout is saved as a new row that names the
    // row it replaces; every device then hides the replaced version.
    const replaced=new Set();
    for(const m of [local,remote]) for(const p of m.values()) if(p.session.replaces!=null) replaced.add(String(p.session.replaces));
    let next=Math.max(Date.now(),...[...local.keys(),...remote.keys()].map(Number))+1;
    const push=[], sessions=[];
    for(const [key,payload] of local){
      if(!remote.has(key)){ push.push({user_id:uid,workout_id:key,payload}); if(!replaced.has(key)) sessions.push(payload.session); continue; }
      if(JSON.stringify(stable(payload))===JSON.stringify(stable(remote.get(key)))){ if(!replaced.has(key)) sessions.push(payload.session); continue; }
      // Local copy was edited after it synced: keep the local edit as a replacement row.
      const id=next++, session={...payload.session,id,replaces:payload.session.id};
      replaced.add(key);
      push.push({user_id:uid,workout_id:String(id),payload:{unit:payload.unit,session}});
      sessions.push(session);
    }
    for(const [key,p] of remote) if(!local.has(key)&&!replaced.has(key)) sessions.push(p.session);
    sessions.sort((a,b)=>a.id-b.id);
    return {push,state:{...state,sessions}};
  }
  function mount(root,app,config=globalThis.LIFT_CONFIG){
    const q=s=>root.querySelector(s), fields=q('fieldset'), say=t=>q('output').textContent=t;
    if(!config?.publishableKey?.startsWith('sb_publishable_')||!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(config.url)){fields.disabled=true;return;}
    say('Local mode. Accounts keep separate workouts. Sign in again after reload.');
    let token,uid,hasProfile=false;
    async function call(path,body,method=body?'POST':'GET'){
      const headers={apikey:config.publishableKey,'Content-Type':'application/json'};
      if(token) headers.Authorization='Bearer '+token;
      const res=await fetch(config.url+path,{headers,method,body:JSON.stringify(body),cache:'no-store',redirect:'error'});
      if(!res.ok){
        const issue=await res.json().catch(()=>null);
        const messages={email_not_confirmed:'Confirm your email before signing in.',invalid_credentials:'Check your email and password.',weak_password:'Choose a stronger password.'};
        throw Error(messages[issue?.error_code] || (res.status===429?'Too many attempts. Try again later.':res.status===401?'Please sign out and sign back in.':'Request failed. Check account and connection, then retry.'));
      }
      const text=await res.text(); return text?JSON.parse(text):null;
    }
    const profiles='/rest/v1/ll_profiles', workouts='/rest/v1/ll_workouts';
    root.onclick=async event=>{
      const action=event.target.closest('button')?.value;
      if(!action||fields.disabled)return;
      fields.disabled=true;
      const name=q('#profile input'), email=q('[type=email]'), password=q('[type=password]');
      try{
        if(action==='out'){
          const logout=call('/auth/v1/logout?scope=local',{});
          token=uid=null; name.value=email.value=''; q('#login').hidden=false;q('#profile').hidden=true;app.switchTo(null);
          say('Signed out on device.');await logout.catch(()=>say('Signed out locally. Server sign-out could not be confirmed.'));return;
        }
        if(!uid){
          if(!email.value.trim() || !email.checkValidity() || !password.value)return say('Enter a valid email and password.');
          const body={email:email.value.trim(),password:password.value};password.value='';
          const auth=await call('/auth/v1/'+(action==='signup'?'signup':'token?grant_type=password'),body);
          if(!auth.access_token||!auth.user?.id)return say('Check your email, then sign in.');
          try{app.switchTo(auth.user.id);}catch(e){app.switchTo(null);throw e;}
          token=auth.access_token;uid=auth.user.id;
          q('#login').hidden=true;q('#profile').hidden=false;
          hasProfile=false;
          const records=await call(profiles+'?user_id=eq.'+uid);
          hasProfile=records.length>0;
          name.value=records[0]?.display_name||'';say('Signed in as '+email.value.trim()+'. Sync is manual; deleted workouts may return. Local workouts and overlay stay separate.');
        }else if(action==='name'){
          if(!name.value.trim())return say('Enter a display name.');
          const display_name=name.value.trim();
          if(!hasProfile)hasProfile=(await call(profiles+'?user_id=eq.'+uid)).length>0;
          if(hasProfile)await call(profiles+'?user_id=eq.'+uid,{display_name},'PATCH');
          else await call(profiles,{user_id:uid,display_name});
          hasProfile=true;say('Profile saved.');
        }else if(action==='sync'){
          const original=app.snapshot(), rows=[];
          for(;;){
            const page=await call(workouts+'?user_id=eq.'+uid+'&order=workout_id&limit=100&offset='+rows.length);
            if(!page.length)break;
            rows.push(...page);
          }
          const {state,push}=merge(JSON.parse(original),rows,uid);
          if(!app.validate(state))throw Error('Invalid workout data. Sync stopped.');
          if(push.length)await call(workouts,push);
          app.commit(state,original);say('Synced '+state.sessions.length+' finished workouts.');
        }
      }catch(e){say(e.message);}finally{fields.disabled=false;}
    };
  }
  return {merge,mount};
})();
if(typeof module!=='undefined')module.exports=LiftSync;
