self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil(clients.openWindow(new URL('./?journal='+Date.now(),self.registration.scope).href));
});
