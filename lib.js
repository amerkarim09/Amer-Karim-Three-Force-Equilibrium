(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.TfLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-6)return x.toExponential(4).replace(/^-/,'−');return x.toFixed(4).replace(/0+$/,'').replace(/\.$/,'').replace(/^-/,'−');}
function lami(f1,f2,theta){
  const F1=num(f1,'القوة الأولى'),F2=num(f2,'القوة الثانية'),T=num(theta,'الزاوية بين القوتين');
  if(F1<=0||F2<=0)throw Error('مقدار كل قوة يجب أن يكون أكبر من صفر.');
  if(T<=0||T>=180)throw Error('الزاوية بين القوتين تكون بين صفر و180 درجة، دون الطرفين.');
  const rad=T*Math.PI/180,F3=Math.sqrt(F1*F1+F2*F2+2*F1*F2*Math.cos(rad));
  const phi=Math.atan2(F2*Math.sin(rad),F1+F2*Math.cos(rad))*180/Math.PI;
  const dir=(phi+180)%360;
  const a13=180-phi,a23=180+phi-T;
  return {f3:F3,dir,a13,a23,a12:T,ratio:F3/Math.sin(rad)};
}
function strings(w,alpha,beta){
  const W=num(w,'الوزن'),A=num(alpha,'زاوية الحبل الأول'),B=num(beta,'زاوية الحبل الثاني');
  if(W<=0)throw Error('الوزن يجب أن يكون أكبر من صفر.');
  if(A<=0||A>=90||B<=0||B>=90)throw Error('زاوية كل حبل مع الأفقي تكون بين صفر و90 درجة، دون الطرفين.');
  const s=Math.sin((A+B)*Math.PI/180),t1=W*Math.cos(B*Math.PI/180)/s,t2=W*Math.cos(A*Math.PI/180)/s;
  return {t1,t2,sum:A+B};
}
function ladder(w,length,theta,mu){
  const W=num(w,'وزن السلم'),L=num(length,'طول السلم'),T=num(theta,'زاوية السلم'),M=num(mu,'معامل الاحتكاك');
  if(W<=0||L<=0)throw Error('وزن السلم وطوله يجب أن يكونا أكبر من صفر.');
  if(T<=0||T>=90)throw Error('زاوية السلم مع الأرض تكون بين صفر و90 درجة، دون الطرفين.');
  if(M<0)throw Error('معامل الاحتكاك لا يكون سالبًا.');
  const tan=Math.tan(T*Math.PI/180),wall=W/(2*tan),floor=W,friction=wall,foot=Math.sqrt(floor*floor+friction*friction);
  const minAngle=Math.atan(1/(2*M))*180/Math.PI;
  const slips=M<1/(2*tan)-1e-12;
  return {wall,floor,friction,foot,minAngle:isFinite(minAngle)?minAngle:null,slips,needed:M};
}
return {lami,strings,ladder,fmt};
}));
