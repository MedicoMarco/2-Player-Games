/* Runs last in the ordered deferred script queue; failed downloads must not leave the loader spinning. */
(function(){
 'use strict';
 const root=document.documentElement;
 const menu=document.getElementById('menu');
 if(root.dataset.pdBoot!=='pending')return;
 // Mixed cached releases: a fully initialized older dashboard can also be shown safely.
 if(window.PlatformDashboard&&menu?.classList.contains('pd-menu')&&menu.querySelector('.pd-page:not([hidden])')&&menu.querySelector('.pd-title')?.textContent){
  menu.removeAttribute('inert');menu.removeAttribute('aria-busy');root.dataset.pdBoot='ready';return;
 }
 root.dataset.pdBoot='failed';
 const message=document.getElementById('pd-startup-message'),retry=document.getElementById('pd-startup-retry');
 if(message)message.textContent='Play2Gether konnte nicht vollständig geladen werden.';
 if(retry)retry.hidden=false;
 window.P2GRelease?.recover();
})();
