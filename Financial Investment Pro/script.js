function scrollToSection(id){ document.getElementById(id).scrollIntoView({behavior:'smooth'}); }
function isValid(num){ return /^\d*\.?\d+$/.test(num); }
function validateInput(value,name){ if(!isValid(value)){ alert(name+" must contain only numbers and decimals"); return false;} return true; }

let growthChart, dcaChart, compareChart;

function calculateGrowth(){
  if(!validateInput(principal.value,"Principal")) return;
  if(!validateInput(rate.value,"Rate")) return;
  if(!validateInput(years.value,"Years")) return;

  let p=+principal.value;
  let r=+rate.value/100;
  let t=+years.value;

  let future=p*Math.pow(1+r,t);
  growthResult.innerHTML=`Future Value: $${future.toLocaleString()}`;

  let labels=[], data=[];
  for(let i=0;i<=t;i++){
    labels.push(i);
    data.push(p*Math.pow(1+r,i));
  }

  if(growthChart) growthChart.destroy();

  growthChart=new Chart(document.getElementById('growthChart'),{
    type:'line',
    data:{labels:labels,datasets:[{label:'Growth',data:data,borderWidth:2}]},
    options:{plugins:{legend:{labels:{color:'#e2e8f0'}}},scales:{x:{ticks:{color:'#e2e8f0'}},y:{ticks:{color:'#e2e8f0'}}}}
  });
}

function calculateDCA(){
  if(!validateInput(monthly.value,"Monthly")) return;
  if(!validateInput(rate2.value,"Rate")) return;
  if(!validateInput(years2.value,"Years")) return;

  let m=+monthly.value;
  let r=+rate2.value/100/12;
  let n=+years2.value*12;

  let total=m*((Math.pow(1+r,n)-1)/r);
  dcaResult.innerHTML=`Portfolio Value: $${total.toLocaleString()}`;

  let labels=[], data=[], value=0;
  for(let i=1;i<=n;i++){
    value=(value+m)*(1+r);
    labels.push(i);
    data.push(value);
  }

  if(dcaChart) dcaChart.destroy();

  dcaChart=new Chart(document.getElementById('dcaChart'),{
    type:'line',
    data:{labels:labels,datasets:[{label:'DCA Growth',data:data,borderWidth:2}]},
    options:{plugins:{legend:{labels:{color:'#e2e8f0'}}},scales:{x:{ticks:{color:'#e2e8f0'}},y:{ticks:{color:'#e2e8f0'}}}}
  });
}

function compareInvestSave(){
  if(!validateInput(initial.value,"Initial")) return;
  if(!validateInput(investRate.value,"Invest Rate")) return;
  if(!validateInput(saveRate.value,"Save Rate")) return;
  if(!validateInput(yearsCompare.value,"Years")) return;

  let p=+initial.value;
  let r1=+investRate.value/100;
  let r2=+saveRate.value/100;
  let t=+yearsCompare.value;

  let invest=p*Math.pow(1+r1,t);
  let save=p*Math.pow(1+r2,t);

  compareResult.innerHTML=`Invest: $${invest.toLocaleString()}<br>Save: $${save.toLocaleString()}<br><strong>${invest>save?'Investing wins 📈':'Saving wins 💰'}</strong>`;

  let labels=[], investData=[], saveData=[];
  for(let i=0;i<=t;i++){
    labels.push(i);
    investData.push(p*Math.pow(1+r1,i));
    saveData.push(p*Math.pow(1+r2,i));
  }

  if(compareChart) compareChart.destroy();

  compareChart=new Chart(document.getElementById('compareChart'),{
    type:'line',
    data:{labels:labels,datasets:[{label:'Invest',data:investData,borderWidth:2},{label:'Save',data:saveData,borderWidth:2}]},
    options:{plugins:{legend:{labels:{color:'#e2e8f0'}}},scales:{x:{ticks:{color:'#e2e8f0'}},y:{ticks:{color:'#e2e8f0'}}}}
  });
}

function realReturn(){
  if(!validateInput(nominal.value,"Return")) return;
  if(!validateInput(inflation.value,"Inflation")) return;

  let r=+nominal.value/100;
  let i=+inflation.value/100;

  let real=((1+r)/(1+i)-1)*100;
  realResult.innerHTML=`Real Return: ${real.toFixed(2)}%`;
}

function resetAll(){
  document.querySelectorAll('input').forEach(i=>i.value="");
  document.querySelectorAll('.result').forEach(r=>r.innerHTML="");
  if(growthChart) growthChart.destroy();
  if(dcaChart) dcaChart.destroy();
  if(compareChart) compareChart.destroy();
}