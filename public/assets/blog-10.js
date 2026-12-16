/* ---------- agenda ao vivo: próximos horários livres ---------- */
(function(){
var list = document.getElementById("agendaSlots");
var statusText = document.getElementById("agendaStatusText");
if(!list) return;
var AGENDA_URL = "https://my-wall-e.vercel.app/agendar/12a76b0b-223d-4efd-8388-c238bed6f09a";
var SB_URL = "https://jhwagvcnbdbehgjxtdcp.supabase.co";
var SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impod2FndmNuYmRiZWhnanh0ZGNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxMDE5MzMsImV4cCI6MjA4ODY3NzkzM30.LqqWaVDDaC3T0Hec4WPYtKt8TH_STZ-jPHHSeRcCbtU";
var PROFILE_ID = "12a76b0b-223d-4efd-8388-c238bed6f09a";
var DAY_KEYS = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];
var WEEKDAYS = ["Domingo","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado"];
var MONTHS = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
function pad(n){ return (n < 10 ? "0" : "") + n; }
function isoLocal(d){ return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
function setStatus(text){ if(statusText) statusText.textContent = text; }
function render(slots){
list.innerHTML = "";
slots.forEach(function(s){
var a = document.createElement("a");
a.className = "slot-card";
a.href = AGENDA_URL;
a.target = "_blank";
a.rel = "noopener";
a.setAttribute("aria-label", "Agendar " + s.weekday.toLowerCase() + ", " + s.dateLabel + ", às " + s.time);
var day = document.createElement("span"); day.className = "slot-day"; day.textContent = s.weekday;
var date = document.createElement("span"); date.className = "slot-date"; date.textContent = s.dateLabel;
var time = document.createElement("span"); time.className = "slot-time"; time.textContent = s.time;
a.appendChild(day); a.appendChild(date); a.appendChild(time);
list.appendChild(a);
});
}
function computeSlots(config, appointments){
var booked = {};
(appointments || []).forEach(function(ap){
var st = String(ap.status || "").toLowerCase();
if(st === "cancelled" || st === "canceled" || st === "cancelado") return;
if(!booked[ap.date]) booked[ap.date] = {};
booked[ap.date][String(ap.busy_time || ap.time || "").slice(0, 5)] = true;
});
var now = new Date();
var slots = [];
for(var off = 0; off < 30 && slots.length < 4; off++){
var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + off);
var cfg = config[DAY_KEYS[d.getDay()]] || {};
var blocked = {};
(cfg.blocked || []).forEach(function(t){ blocked[t] = true; });
var dayBooked = booked[isoLocal(d)] || {};
for(var h = 7; h <= 22 && slots.length < 4; h++){
var t = pad(h) + ":00";
if(cfg.enabled === false || blocked[t] || dayBooked[t]) continue;
if(off === 0 && new Date(d.getFullYear(), d.getMonth(), d.getDate(), h) <= now) continue;
slots.push({
weekday: WEEKDAYS[d.getDay()],
dateLabel: d.getDate() + " de " + MONTHS[d.getMonth()],
time: t
});
}
}
return slots;
}
function sbGet(path){
var ctrl = ("AbortController" in window) ? new AbortController() : null;
var timer = ctrl ? setTimeout(function(){ ctrl.abort(); }, 8000) : null;
return fetch(SB_URL + "/rest/v1/" + path, {
headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY },
signal: ctrl ? ctrl.signal : undefined
}).then(function(r){
if(timer) clearTimeout(timer);
if(!r.ok) throw new Error("HTTP " + r.status);
return r.json();
});
}
function sbRpc(fn, body){
var ctrl = ("AbortController" in window) ? new AbortController() : null;
var timer = ctrl ? setTimeout(function(){ ctrl.abort(); }, 8000) : null;
return fetch(SB_URL + "/rest/v1/rpc/" + fn, {
method: "POST",
headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json" },
body: JSON.stringify(body),
signal: ctrl ? ctrl.signal : undefined
}).then(function(r){
if(timer) clearTimeout(timer);
if(!r.ok) throw new Error("HTTP " + r.status);
return r.json();
});
}
var todayIso = isoLocal(new Date());
Promise.all([
sbGet("weekly_schedule?user_id=eq." + PROFILE_ID + "&select=schedule_config"),
sbRpc("public_busy_slots", { p_profile_id: PROFILE_ID, p_from: todayIso, p_to: isoLocal(new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 30)) })
]).then(function(res){
var rows = res[0];
if(!rows || !rows.length || !rows[0].schedule_config) throw new Error("sem configuração da agenda");
var slots = computeSlots(rows[0].schedule_config, res[1]);
if(slots.length){
render(slots);
setStatus("Horários ao vivo");
} else {
list.innerHTML = "";
var p = document.createElement("p");
p.className = "agenda-empty";
p.textContent = "No momento não há horários livres nos próximos dias. Toque no botão abaixo para ver a agenda completa.";
list.appendChild(p);
setStatus("Horários ao vivo");
}
}).catch(function(){
/* mantém os horários já exibidos na página e o botão para a agenda */
setStatus("Horários mais recentes");
});
})();