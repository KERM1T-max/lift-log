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
    const push=[], sessions=[], replacedBy=new Map();
    for(const m of [local,remote]) for(const p of m.values()) if(p.session.replaces!=null) replacedBy.set(String(p.session.replaces),p.session.id);
    for(const [key,payload] of local){
      if(!remote.has(key)){ push.push({user_id:uid,workout_id:key,payload}); if(!replaced.has(key)) sessions.push(payload.session); continue; }
      if(JSON.stringify(stable(payload))===JSON.stringify(stable(remote.get(key)))){ if(!replaced.has(key)) sessions.push(payload.session); continue; }
      // Local copy was edited after it synced: keep the local edit as a replacement row.
      const id=next++, session={...payload.session,id,replaces:payload.session.id};
      replaced.add(key);
      replacedBy.set(key,id);
      push.push({user_id:uid,workout_id:String(id),payload:{unit:payload.unit,session}});
      sessions.push(session);
    }
    for(const [key,p] of remote) if(!local.has(key)&&!replaced.has(key)) sessions.push(p.session);
    sessions.sort((a,b)=>a.id-b.id);
    // An edit in progress follows its workout to the replacement id, so finishing it updates
    // the visible record instead of re-creating the hidden original.
    let draft=state.draft;
    if(draft&&draft.editId!=null){
      let target=draft.editId;
      for(let hops=0;replacedBy.has(String(target))&&hops<50;hops++) target=replacedBy.get(String(target));
      if(target!==draft.editId) draft={...draft,editId:target};
    }
    return {push,state:{...state,sessions,draft}};
  }
  function mount(root,app,config=globalThis.LIFT_CONFIG){
    const q=s=>root.querySelector(s), fields=q('fieldset'), say=t=>q('output').textContent=t;
    if(!config?.publishableKey?.startsWith('sb_publishable_')||!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(config.url)){fields.disabled=true;return;}
    say('Local mode. Accounts keep separate workouts.');
    const name=q('#profile input'), email=q('[type=email]'), password=q('[type=password]');
    const repeat=q('#repeatPass'), next=q('#newPass'), againPass=q('#repeatNew');
    let creating=false, resendAfter=0;
    function reveal(on){
      password.type=on?'text':'password';
      q('[value=reveal]').textContent=on?'Hide password':'Show password';
    }
    root.addEventListener('select-login',e=>{if(!uid && !fields.disabled)mode(e.detail==='signup');});
    function mode(create){
      root.dispatchEvent(new CustomEvent('login-mode',{detail:create?'signup':'signin'}));
      creating=create;reveal(false);
      password.value=repeat.value='';
      password.autocomplete=create?'new-password':'current-password';
      q('#repeatLabel').hidden=q('[value=signup]').hidden=!create;
      q('[value=signin]').hidden=q('[value=resend]').hidden=create;
      q('[value=showSignup]').setAttribute('aria-pressed',String(create));
      q('[value=showLogin]').setAttribute('aria-pressed',String(!create));
      say(create?'Use at least 8 characters. Confirm your email before signing in.':'Sign in with your confirmed email.');
    }
    function change(open,message=''){
      next.value=againPass.value='';
      q('#change').hidden=!open;q('[value=change]').hidden=open;
      q('#passStatus').textContent=message;
    }
    function problem(a,b){
      if(a.value.length<8)return 'Use at least 8 characters.';
      if(a.value!==b.value)return 'Passwords do not match. Retype the confirmation.';
    }
    root.addEventListener('keydown',e=>{
      if(e.key!=='Enter'||e.isComposing||!e.target.matches('input'))return;
      e.preventDefault();
      const action=e.target.closest('#login')?(creating?'signup':'signin'):e.target===name?'name':'updatePass';
      q(`[value=${action}]`).click();
    });
    const profiles='/rest/v1/ll_profiles', workouts='/rest/v1/ll_workouts';
    // Remembered sign-in: the Supabase session stays on this device until sign-out,
    // or until the server rejects its refresh token.
    const SESSION='liftlog-session';
    let token,uid,session=null,refreshing=null,hasProfile=false,running=null,again=false,note='';
    // switchTo returns how many signed-out workouts it brought into the account.
    const brought=n=>{note=n?'Brought '+n+' workout'+(n===1?'':'s')+' from this device into the account. ':'';};
    function stored(){
      try{
        const s=JSON.parse(localStorage.getItem(SESSION));
        return s&&typeof s.access_token==='string'&&typeof s.refresh_token==='string'&&Number.isFinite(s.expires_at)&&/^[0-9a-f-]+$/.test(s.uid)?s:null;
      }catch(e){return null;}
    }
    function remember(auth,id){
      session={access_token:auth.access_token,refresh_token:auth.refresh_token,expires_at:auth.expires_at||Math.floor(Date.now()/1000)+(auth.expires_in||3600),uid:id};
      token=session.access_token;uid=id;
      try{localStorage.setItem(SESSION,JSON.stringify(session));}catch(e){}
    }
    function signedOut(message){
      change(false);mode(false);
      session=null;token=uid=null;hasProfile=false;
      try{localStorage.removeItem(SESSION);}catch(e){}
      name.value=email.value='';q('#login').hidden=false;q('#profile').hidden=true;app.switchTo(null);
      say(message);
    }
    function request(path,body,method,bearer){
      const headers={apikey:config.publishableKey,'Content-Type':'application/json'};
      if(bearer) headers.Authorization='Bearer '+bearer;
      return fetch(config.url+path,{headers,method,body:JSON.stringify(body),cache:'no-store',redirect:'error'});
    }
    async function refresh(){
      // Another window may already have refreshed; its newer session wins.
      const other=stored(), mine=other?.uid===uid?other:session;
      if(mine.expires_at-Date.now()/1000>60){session=mine;token=mine.access_token;return;}
      const res=await request('/auth/v1/token?grant_type=refresh_token',{refresh_token:mine.refresh_token},'POST');
      if(res.status===400||res.status===401){signedOut('Session expired. Sign in again.');throw Error('Session expired. Sign in again.');}
      const auth=res.ok?await res.json().catch(()=>null):null;
      if(!auth?.access_token||!auth.refresh_token) throw Error('Could not refresh sign-in. Will retry.');
      remember(auth,uid);
    }
    // Supabase rotates refresh tokens, so only one refresh may run at a time.
    function fresh(){
      if(!session||session.expires_at-Date.now()/1000>60) return Promise.resolve();
      return refreshing??=refresh().finally(()=>{refreshing=null;});
    }
    async function call(path,body,method=body?'POST':'GET'){
      await fresh();
      const res=await request(path,body,method,token);
      if(!res.ok){
        const issue=await res.json().catch(()=>null);
        const messages={email_not_confirmed:'Confirm your email first. Check spam or resend the confirmation.',invalid_credentials:path.endsWith('/signup')?'Sign-up failed. If you already registered, confirm your email and sign in.':'Sign-in failed. Check your email and password, or choose Sign up for a new account.',weak_password:'Choose a stronger password.',same_password:'Choose a different password.',user_already_exists:'Try signing in or resend the confirmation email.',email_exists:'Try signing in or resend the confirmation email.',over_email_send_rate_limit:'Email limit reached. Wait before requesting another email.',email_address_invalid:'Enter a valid email address.',reauthentication_needed:'Sign out and sign back in before changing your password.'};
        if(path.includes('grant_type=password') && issue?.error_code==='invalid_credentials')
          throw Error('Email and password did not match. Use the original password, not one from a repeat signup. If signed in elsewhere, change it in Profile.');
        if(issue?.error_code==='email_address_not_authorized')throw Error('Email delivery is restricted by the project mail settings. Contact support.');
        throw Error(messages[issue?.error_code] || (res.status===429?'Too many attempts. Try again later.':res.status===401?'Please sign out and sign back in.':'Request failed. Check account and connection, then retry.'));
      }
      const text=await res.text(); return text?JSON.parse(text):null;
    }
    async function syncOnce(){
      const original=app.snapshot(), rows=[];
      for(;;){
        const page=await call(workouts+'?user_id=eq.'+uid+'&order=workout_id&limit=100&offset='+rows.length);
        if(!page.length)break;
        rows.push(...page);
      }
      const {state,push}=merge(JSON.parse(original),rows,uid);
      if(!app.validate(state))throw Error('Invalid workout data. Sync stopped.');
      if(push.length)await call(workouts,push);
      app.commit(state,original);
      return state.sessions.length;
    }
    // One sync at a time: a trigger during a sync queues a single follow-up run.
    function autoSync(){
      if(!uid) return Promise.resolve();
      if(running){again=true;return running;}
      running=(async()=>{
        // Yield once so `running` is assigned before any early return reaches `finally`;
        // otherwise an offline trigger clears the lock first and then leaves it set forever.
        await null;
        try{
          do{
            again=false;
            if(!navigator.onLine){say('Offline, will sync later.');return;}
            say('Syncing...');
            const count=await syncOnce();
            if(uid){say(note+'Synced just now · '+count+' finished workouts.');note='';}
          }while(again&&uid);
        }catch(e){
          console.warn('Lift Log sync:',e);
          if(uid) say(!navigator.onLine||e instanceof TypeError?'Offline, will sync later.':e.message);
        }finally{running=null;}
      })();
      return running;
    }
    addEventListener('liftlog-finished',()=>autoSync());
    addEventListener('online',()=>autoSync());
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)autoSync();});
    root.onclick=async event=>{
      const action=event.target.closest('button')?.value;
      if(!action||fields.disabled)return;
      fields.disabled=true;
      try{
        if(action==='out'){
          const bearer=token;
          signedOut('Signed out on device.');
          if(bearer) await request('/auth/v1/logout?scope=local',{},'POST',bearer).then(r=>{if(!r.ok)throw r;}).catch(()=>say('Signed out locally. Server sign-out could not be confirmed.'));
          return;
        }
        if(!uid){
          if(action==='showSignup'||action==='showLogin')return mode(action==='showSignup');
          if(action==='reveal')return reveal(password.type==='password');
          reveal(false);
          if(action==='resend'){
            if(Date.now()<resendAfter)return say('Wait a minute before requesting another confirmation.');
            if(!email.value.trim()||!email.checkValidity())return say('Enter a valid email address first.');
            password.value='';
            await call('/auth/v1/resend',{type:'signup',email:email.value.trim()});
            resendAfter=Date.now()+60000;
            return say('Request accepted. Only pending accounts get a confirmation. This does not reset your password.');
          }
          if(action!=='signup'&&action!=='signin')return;
          if(!email.value.trim() || !email.checkValidity() || !password.value)return say('Enter a valid email and password.');
          if(action==='signup'&&problem(password,repeat))return say(problem(password,repeat));
          repeat.value='';say(creating?'Creating account…':'Signing in…');
          const body={email:email.value.trim(),password:password.value};password.value='';
          const auth=await call('/auth/v1/'+(action==='signup'?'signup':'token?grant_type=password'),body);
          if(!auth?.access_token||!auth.user?.id){
            mode(false);return say('New account? Check your inbox for the latest link. Already confirmed? Sign in with your original password. Signing up again does not change it.');
          }
          mode(false);
          // switchTo copies every signed-out workout into the account before the first sync.
          try{brought(app.switchTo(auth.user.id));}catch(e){app.switchTo(null);throw e;}
          remember(auth,auth.user.id);
          q('#login').hidden=true;q('#profile').hidden=false;
          hasProfile=false;
          const records=await call(profiles+'?user_id=eq.'+uid);
          hasProfile=records.length>0;
          name.value=records[0]?.display_name||'';say('Signed in as '+email.value.trim()+'. Workouts sync automatically; deleted workouts may return.');
          autoSync();
        }else if(action==='change'||action==='cancelPass'){
          change(action==='change',action==='change'?'Use at least 8 characters.':'');
        }else if(action==='updatePass'){
          const error=problem(next,againPass);
          if(error)return q('#passStatus').textContent=error;
          const id=uid;
          try{
            await call('/auth/v1/user',{password:next.value},'PUT');
            if(uid===id)change(false,'Password changed. Use it next time you sign in.');
          }catch(e){if(uid===id)change(true,e.message);}
        }else if(action==='name'){
          if(!name.value.trim())return say('Enter a display name.');
          const display_name=name.value.trim();
          if(!hasProfile)hasProfile=(await call(profiles+'?user_id=eq.'+uid)).length>0;
          if(hasProfile)await call(profiles+'?user_id=eq.'+uid,{display_name},'PATCH');
          else await call(profiles,{user_id:uid,display_name});
          hasProfile=true;say('Profile saved.');
        }else if(action==='sync'){
          await autoSync();
        }
      }catch(e){say(e.message);}finally{fields.disabled=false;}
    };
    const saved=stored();
    if(saved){
      session=saved;token=saved.access_token;uid=saved.uid;
      try{brought(app.switchTo(uid));}catch(e){signedOut('Could not open the saved account. Sign in again.');}
      if(uid){
        q('#login').hidden=true;q('#profile').hidden=false;
        say('Signed in. Syncing...');
        call(profiles+'?user_id=eq.'+uid).then(r=>{hasProfile=r.length>0;name.value=r[0]?.display_name||'';}).catch(()=>{});
        autoSync();
      }
    }
  }
  return {merge,mount};
})();
if(typeof module!=='undefined')module.exports=LiftSync;
