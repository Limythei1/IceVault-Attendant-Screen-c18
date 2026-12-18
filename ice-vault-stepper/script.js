const bookings = [
 {code:"IV-24083",name:"Amina Yusuf",phone:"0803 214 8871",produce:"Tomatoes",qty:48,unit:"crates",time:"22 Nov, 09:30",status:"Pending check-in",facility:"Kano Fresh Hub",zone:"Chiller A · Row 04",dates:"22 Nov – 29 Nov 2026",rate:"₦1,800",notes:"Customer will arrive with two assistants. Keep crates in the low-humidity tomato zone."},
 {code:"IV-24082",name:"Chinedu Okafor",phone:"0805 662 1044",produce:"Peppers",qty:24,unit:"crates",time:"22 Nov, 08:15",status:"In storage"},
 {code:"IV-24079",name:"Fatima Bello",phone:"0810 449 2390",produce:"Carrots",qty:36,unit:"crates",time:"21 Nov, 16:45",status:"In storage"},
 {code:"IV-24076",name:"Emmanuel Adeyemi",phone:"0706 281 7762",produce:"Greens",qty:18,unit:"crates",time:"21 Nov, 12:20",status:"Pending checkout"},
 {code:"IV-24071",name:"Hauwa Abdullahi",phone:"0802 990 4421",produce:"Mangoes",qty:60,unit:"crates",time:"20 Nov, 14:00",status:"In storage"},
 {code:"IV-24068",name:"Babatunde Akinyemi",phone:"0814 321 5608",produce:"Cucumbers",qty:30,unit:"crates",time:"20 Nov, 10:30",status:"Checked Out"}
];
let currentBooking = bookings[0];
let selectedCondition = "Good";
let selectedPhotos = 0;
const $ = id => document.getElementById(id);
const pages = ["bookings","lookup","verified","details","checkin"];
function showPage(name){
 pages.forEach(p=>$(p+"Page").classList.toggle("hidden",p!==name));
 window.scrollTo({top:0,behavior:"smooth"});
}
function toast(message){const t=$("toast");t.textContent=message;t.classList.remove("hidden");setTimeout(()=>t.classList.add("hidden"),2600)}
function statusClass(status){return status==="In storage"?"storage":status==="Pending checkout"?"checkout":status==="Checked Out"?"checked":"pending"}
function renderBookings(){
 const query=$("bookingFilter").value.toLowerCase(), status=$("statusFilter").value;
 const rows=bookings.filter(b=>(status==="all"||b.status===status)&&[b.code,b.name,b.phone,b.produce].join(" ").toLowerCase().includes(query));
 $("bookingCount").textContent=`${rows.length} of ${bookings.length} bookings`;
 $("bookingRows").innerHTML=rows.map(b=>`<tr><td><strong>${b.name}</strong><small>${b.code} · ${b.phone}</small></td><td>${b.produce}</td><td>${b.qty} ${b.unit}</td><td>${b.time}</td><td><span class="status ${statusClass(b.status)}">● ${b.status}</span></td><td><button class="row-action" data-code="${b.code}" aria-label="Open booking">›</button></td></tr>`).join("")||'<tr><td colspan="6">No bookings match your search.</td></tr>';
 document.querySelectorAll(".row-action").forEach(btn=>btn.addEventListener("click",()=>{currentBooking=bookings.find(b=>b.code===btn.dataset.code);showPage("details");populateDetails()}));
}
function populateDetails(){
 const b=currentBooking;
 $("detailCode").textContent=b.code;$("customerPhone").textContent=b.phone;
 $("detailInfo").innerHTML=`<div><small>Customer</small><strong>${b.name}</strong><small>${b.phone}</small></div><div><small>Produce type</small><strong>${b.produce}</strong><small>Fresh produce</small></div><div><small>Reserved quantity</small><strong>${b.qty} ${b.unit}</strong></div><div><small>Storage date range</small><strong>${b.dates||"22 Nov – 29 Nov 2026"}</strong></div><div><small>Daily rate</small><strong>${b.rate||"₦1,800"}</strong></div><div><small>Booking reference</small><strong>${b.code}</strong></div>`;
}
function populateLookup(){
 const b=currentBooking;
 $("lookupResult").innerHTML=`<div class="success-icon">✓</div><strong>Booking found</strong><p>We found a matching reservation in the booking register.</p><div class="result-match"><strong>${b.name} · ${b.code}</strong><p>${b.produce} · ${b.qty} ${b.unit} · ${b.phone}</p><div style="margin-top:13px"><span class="status ${statusClass(b.status)}">${b.status}</span></div></div><button class="primary full" id="verifyFound">Verify this booking →</button>`;
 $("verifyFound").addEventListener("click",()=>{populateVerified();showPage("verified")});
}
function populateVerified(){
 const b=currentBooking;
 $("verifiedInfo").innerHTML=`<div class="info-block"><small>CUSTOMER INFORMATION</small><div><strong>${b.name}</strong><p>${b.phone}</p></div><div class="info-line"><span>Booking code</span><strong>${b.code}</strong></div><div class="info-line"><span>Produce type</span><strong>${b.produce}</strong></div><div class="info-line"><span>Reserved quantity</span><strong>${b.qty} ${b.unit}</strong></div></div><div class="info-block"><small>BOOKING STATUS</small><div><span class="status ${statusClass(b.status)}">${b.status}</span></div><p>Confirm produce and quantity at the weigh-in point.</p><div class="info-line"><span>Storage dates</span><strong>${b.dates||"22 Nov – 29 Nov 2026"}</strong></div><div class="info-line"><span>Facility</span><strong>Kano Fresh Hub</strong></div><div class="info-line"><span>Assigned zone</span><strong>${b.zone||"Chiller A · Row 04"}</strong></div></div>`;
}
function setStage(n){
 document.querySelectorAll(".form-stage").forEach(s=>s.classList.toggle("hidden",Number(s.dataset.stage)!==n));
 document.querySelectorAll(".inner-step").forEach((s,i)=>{s.classList.toggle("active",i+1===n);s.classList.toggle("done",i+1<n);s.querySelector("b").textContent=i+1<n?"✓":i+1});
 if(n===2){$("conditionBanner").textContent=`${$("produceType").value} received from ${currentBooking.name}`;$("conditionQuantity").textContent=`${$("actualQty").value} ${$("unit").value.toLowerCase()} to assess · ${currentBooking.code}`}
 if(n===3)buildReview();
}
function startCheckin(){
 const b=currentBooking;
 $("workflowCode").textContent=b.code;$("bannerCode").textContent=`${b.code} · ${b.name}`;$("bannerMeta").textContent=`${b.produce} · Expected ${b.time}`;
 $("customerName").value=b.name;$("produceType").value=b.produce;$("reservedQty").value=`${b.qty} ${b.unit}`;$("actualQty").value=b.qty;$("unit").value=b.unit[0].toUpperCase()+b.unit.slice(1);
 $("summaryProduce").textContent=b.produce;$("summaryCustomer").textContent=b.name;$("summaryCode").textContent=b.code;$("summaryReserved").textContent=`${b.qty} ${b.unit}`;
 $("checkinDate").value=new Date().toISOString().slice(0,16);$("attendant").value="Kabiru Adamu";
 $("arrivalNotes").value=b.notes||"";selectedCondition="Good";selectedPhotos=0;$("photoCount").textContent="0 photos selected";
 document.querySelectorAll(".condition-option").forEach(x=>x.classList.toggle("selected",x.dataset.condition==="Good"));
 setStage(1);showPage("checkin");
}
function buildReview(){
 const b=currentBooking, actual=Number($("actualQty").value), unit=$("unit").value;
 $("reviewWarning").classList.toggle("hidden",actual===b.qty);
 $("reviewWarning").textContent=`Review quantity mismatch: this booking reserved ${b.qty} ${b.unit}, but ${actual} ${unit.toLowerCase()} were received.`;
 const line=(label,value)=>`<div class="info-line"><span>${label}</span><strong>${value||"—"}</strong></div>`;
 $("reviewCustomer").innerHTML=line("Customer",b.name)+line("Produce", $("produceType").value)+line("Booking reference",b.code);
 $("reviewQuantity").innerHTML=line("Reserved quantity",`${b.qty} ${b.unit}`)+line("Actual quantity received",`${actual} ${unit}`)+line("Difference",`${actual-b.qty} ${unit}`);
 $("reviewCondition").innerHTML=line("Condition",selectedCondition)+line("Condition notes",$("conditionNotes").value)+line("Photos",`${selectedPhotos} selected`);
 $("reviewReceiving").innerHTML=line("Check-in time",$("checkinDate").value.replace("T"," ")) +line("Attendant",$("attendant").value)+line("Additional notes",$("arrivalNotes").value);
}
function validateStage1(){
 if(Number($("actualQty").value)<=0||!$("attendant").value.trim()||!$("checkinDate").value||!$("arrivalNotes").value.trim()){toast("Complete all required fields before continuing.");return false}
 return true;
}
$("today").textContent=new Intl.DateTimeFormat("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date());
renderBookings();
$("bookingFilter").addEventListener("input",renderBookings);$("statusFilter").addEventListener("change",renderBookings);
$("resetFilters").addEventListener("click",()=>{$("bookingFilter").value="";$("statusFilter").value="all";renderBookings()});
document.querySelectorAll("[data-go]").forEach(btn=>btn.addEventListener("click",()=>showPage(btn.dataset.go)));
$("topFind").addEventListener("click",()=>showPage("lookup"));
$("searchBooking").addEventListener("click",()=>{
 const q=$("lookupInput").value.trim().toLowerCase();
 const found=bookings.find(b=>[b.code,b.name,b.phone].some(v=>v.toLowerCase().includes(q))&&q);
 $("lookupError").classList.toggle("hidden",!!found);
 if(found){currentBooking=found;populateLookup()}else{$("lookupResult").innerHTML='<div class="search-icon">⌕</div><strong>Ready to search</strong><p>Enter a booking code, customer name or phone number to see a matching reservation.</p>'}
});
$("lookupInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("searchBooking").click()});
$("openCheckin").addEventListener("click",()=>{startCheckin()});
$("detailCheckin").addEventListener("click",()=>startCheckin());
$("minusQty").addEventListener("click",()=>{$("actualQty").value=Math.max(0,Number($("actualQty").value)-1)});
$("plusQty").addEventListener("click",()=>{$("actualQty").value=Number($("actualQty").value)+1});
$("toCondition").addEventListener("click",()=>{if(validateStage1())setStage(2)});
$("backToDetails").addEventListener("click",()=>setStage(1));
document.querySelectorAll(".condition-option").forEach(btn=>btn.addEventListener("click",()=>{selectedCondition=btn.dataset.condition;document.querySelectorAll(".condition-option").forEach(x=>x.classList.toggle("selected",x===btn))}));
$("photoInput").addEventListener("change",e=>{selectedPhotos=e.target.files.length;$("photoCount").textContent=`${selectedPhotos} photo${selectedPhotos===1?"":"s"} selected`});
$("toReview").addEventListener("click",()=>{if(!$("conditionNotes").value.trim()){toast("Add condition notes before continuing.");return}setStage(3)});
$("backToCondition").addEventListener("click",()=>setStage(2));
$("confirmCheckin").addEventListener("click",()=>{
 currentBooking.status="In storage";
 const actual=Number($("actualQty").value),unit=$("unit").value;
 $("confirmationSummary").innerHTML=`<div class="info-line"><span>Customer</span><strong>${currentBooking.name}</strong></div><div class="info-line"><span>Produce received</span><strong>${$("produceType").value}</strong></div><div class="info-line"><span>Quantity received</span><strong>${actual} ${unit}</strong></div><div class="info-line"><span>Condition</span><strong>${selectedCondition}</strong></div><div class="info-line"><span>Booking reference</span><strong>${currentBooking.code}</strong></div>`;
 setStage(4);renderBookings();toast("Check-in record saved in this demo.");
});
$("viewBookings").addEventListener("click",()=>{showPage("bookings");renderBookings()});
$("viewRecord").addEventListener("click",()=>{showPage("details");populateDetails()});
