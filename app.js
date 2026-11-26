const CASES = [
{
 id:"001", title:"El robo del examen digital", level:"Intermedio · Seguridad informática",
 intro:"El jueves, a las 10:17 a. m., desapareció un examen digital del servidor de una institución ficticia. El archivo fue eliminado desde la PC-04. Cuatro personas estuvieron relacionadas con el laboratorio esa mañana. Tu trabajo es determinar quién realizó la eliminación y explicar cómo se puede demostrar.",
 suspects:[
  ["Andrés","Estudiante. Salió del laboratorio a las 9:45 a. m."],
  ["Camila","Estudiante. Trabajó en la PC-04 hasta las 10:20 a. m."],
  ["Daniel","Técnico. Ingresó a las 10:00 a. m. y utilizó la PC-02."],
  ["Sofía","Asistente. Salió del laboratorio a las 10:10 a. m."]
 ],
 evidence:[
  "El archivo del examen fue eliminado a las 10:17 a. m.",
  "El registro del servidor identifica la PC-04 como equipo desde el que se ejecutó la eliminación.",
  "Daniel estaba trabajando en la PC-02 a las 10:17 a. m.",
  "Camila había iniciado sesión en la PC-04.",
  "La cuenta que ejecutó la eliminación fue «admin_aux».",
  "El registro de asignación de cuentas indica que «admin_aux» era una cuenta temporal entregada a Sofía para realizar una revisión, y no se había cerrado su sesión en la PC-04."
 ],
 mission:"Identifica a la persona responsable, explica qué descuido permitió la eliminación y cita al menos dos evidencias concretas.",
 answer:"Sofía",
 explanation:"Sofía es la responsable. Aunque salió del laboratorio a las 10:10, su cuenta temporal admin_aux permaneció abierta en la PC-04. La eliminación se realizó desde ese equipo a las 10:17 utilizando esa cuenta. La hora de salida no descarta que su sesión quedara abierta y fuera utilizada.",
 proof:["La eliminación ocurrió a las 10:17 desde la PC-04.","La cuenta utilizada fue admin_aux.","El registro indica que admin_aux fue asignada temporalmente a Sofía y que su sesión no se cerró en la PC-04."],
 aliases:["sofia","sofía","sofia asistente"]
},
{
 id:"002", title:"El robot que cambió de rumbo", level:"Intermedio · Robótica",
 intro:"Durante una demostración escolar, un robot móvil debía avanzar en línea recta, pero giró inesperadamente y golpeó una caja. El equipo dejó de funcionar después de la prueba. Cuatro integrantes participaron en la preparación. Los registros y las notas de mantenimiento permiten reconstruir lo sucedido.",
 suspects:[
  ["Mateo","Programó la secuencia de movimientos del robot."],
  ["Valeria","Conectó los sensores ultrasónicos."],
  ["Diego","Cambió la batería antes de la demostración."],
  ["Lucía","Realizó la prueba final y anotó los resultados."]
 ],
 evidence:[
  "El programa cargado ordenaba avanzar durante dos segundos y luego detenerse.",
  "El registro de prueba muestra que el sensor frontal reportó una distancia de 4 cm de forma continua.",
  "La hoja de conexiones indica que el sensor frontal estaba conectado al pin A1, aunque el programa leía el pin A0.",
  "Mateo no modificó el programa después de la primera prueba.",
  "La lista de montaje registra que Valeria conectó el sensor al pin A1 siguiendo un diagrama antiguo.",
  "La batería tenía carga suficiente y el motor funcionaba correctamente en una prueba independiente."
 ],
 mission:"Determina quién cometió el error que provocó el comportamiento inesperado. Explica la causa técnica, no solamente quién tocó el robot.",
 answer:"Valeria",
 explanation:"Valeria conectó el sensor al pin A1, pero el programa leía A0. Por tanto, el robot no recibía la lectura correcta del sensor y no detectaba el obstáculo como debía. La causa fue una discrepancia entre el cableado y el programa.",
 proof:["La hoja de conexiones ubica el sensor en A1.","El programa leía el sensor desde A0.","El registro mostró una lectura fija de 4 cm, señal de que el programa no estaba leyendo el sensor conectado correctamente."],
 aliases:["valeria"]
},
{
 id:"003", title:"El acceso de madrugada", level:"Avanzado · Ciberseguridad",
 intro:"Una plataforma escolar ficticia registró un acceso a las 2:13 a. m. La cuenta pertenecía a un estudiante que afirma no haber utilizado el sistema esa noche. El equipo de soporte reunió registros de inicio de sesión, cambios de contraseña y actividad de dispositivos.",
 suspects:[
  ["Nicolás","Propietario de la cuenta afectada."],
  ["Elena","Compañera que conocía el usuario, pero no la contraseña."],
  ["Bruno","Ayudante que revisó el equipo del estudiante esa tarde."],
  ["Marcos","Administrador que supervisaba los registros del servidor."]
 ],
 evidence:[
  "El acceso de las 2:13 a. m. se realizó desde un dispositivo identificado como TABLET-17.",
  "La cuenta afectada tenía activada la verificación en dos pasos.",
  "A las 2:11 a. m. se registró la aprobación de una notificación de inicio de sesión desde TABLET-17.",
  "El inventario indica que TABLET-17 fue prestada a Bruno para soporte técnico y debía devolverse al finalizar la jornada.",
  "El registro de devolución muestra que la tablet no fue entregada esa tarde.",
  "No hubo cambios de contraseña ni actividad administrativa de Marcos durante ese intervalo."
 ],
 mission:"Identifica quién tuvo la oportunidad de utilizar la cuenta y qué evidencia vincula a esa persona con el acceso. Distingue entre el propietario de la cuenta y quien pudo usarla.",
 answer:"Bruno",
 explanation:"Bruno es el responsable más respaldado por las evidencias: tenía asignada la TABLET-17, el dispositivo desde el que se aprobó el acceso, y no la devolvió al finalizar la jornada. La cuenta de Nicolás fue utilizada desde ese dispositivo.",
 proof:["El acceso se originó desde TABLET-17.","La aprobación de dos pasos se realizó desde TABLET-17 dos minutos antes.","El inventario y el registro de devolución vinculan la tablet con Bruno y muestran que no fue devuelta."],
 aliases:["bruno"]
},
{
 id:"004", title:"Los cinco mil desaparecidos", level:"Intermedio · Análisis de datos",
 intro:"Una empresa ficticia detectó una diferencia de $5,000 en su hoja de presupuesto mensual. Cuatro personas introdujeron o revisaron datos. El total esperado era $18,450, pero el informe final muestra $13,450. Debes encontrar el error que explica exactamente la diferencia.",
 suspects:[
  ["Paula","Preparó la hoja de presupuesto y las fórmulas."],
  ["Héctor","Registró los pagos a proveedores."],
  ["Sara","Revisó el formato y los encabezados."],
  ["Iván","Exportó el informe final a PDF."]
 ],
 evidence:[
  "La suma de las facturas originales es $18,450.",
  "El informe PDF presenta un total de $13,450.",
  "La fórmula de total en la hoja de cálculo es =SUMA(B2:B8).",
  "La factura de mantenimiento por $5,000 está registrada en la celda B9.",
  "El historial de cambios muestra que Paula modificó la fórmula del total después de insertar la fila de mantenimiento.",
  "La exportación a PDF conserva exactamente el valor calculado por la hoja."
 ],
 mission:"Identifica quién introdujo el error del cálculo y explica por qué el total quedó exactamente $5,000 por debajo.",
 answer:"Paula",
 explanation:"Paula modificó la fórmula, que suma únicamente B2:B8, mientras la factura de $5,000 está en B9. Por eso la factura quedó fuera del total. Iván solamente exportó el resultado calculado.",
 proof:["La factura de $5,000 se encuentra en B9.","La fórmula suma solamente B2:B8 y excluye B9.","El historial de cambios atribuye la modificación de la fórmula a Paula."],
 aliases:["paula"]
},
{
 id:"005", title:"La muestra desaparecida", level:"Avanzado · Investigación científica",
 intro:"En un laboratorio escolar ficticio desapareció una muestra identificada como M-24. El inventario la registró a las 9:00 a. m., pero a las 11:00 a. m. ya no estaba en el refrigerador. Cuatro personas participaron en actividades dentro del laboratorio.",
 suspects:[
  ["Gabriel","Preparó las etiquetas de las muestras."],
  ["Renata","Registró las temperaturas del refrigerador."],
  ["Tomás","Trasladó materiales al laboratorio vecino."],
  ["Mía","Limpió la mesa de trabajo y organizó los recipientes."]
 ],
 evidence:[
  "La cámara registra que el recipiente M-24 salió del refrigerador a las 10:22 a. m.",
  "El registro de traslado indica que Tomás llevó una bandeja al laboratorio vecino a las 10:20 a. m.",
  "La bandeja devuelta por Tomás tenía un espacio vacío con la etiqueta M-24 adherida.",
  "Gabriel imprimió etiquetas adicionales, pero el registro muestra que ninguna fue asignada a M-24.",
  "Renata anotó temperaturas normales durante todo el periodo.",
  "Mía limpió la mesa después de las 10:40 a. m., cuando la muestra ya había salido del refrigerador."
 ],
 mission:"Determina quién trasladó la muestra y explica qué evidencias permiten reconstruir su recorrido.",
 answer:"Tomás",
 explanation:"Tomás trasladó la bandeja al laboratorio vecino. La hora de salida de la muestra coincide con su traslado y la bandeja regresó con el espacio de M-24 vacío y su etiqueta adherida.",
 proof:["La muestra salió del refrigerador a las 10:22 a. m.","Tomás trasladó una bandeja a las 10:20 a. m.","La bandeja regresó con un espacio vacío y la etiqueta M-24."],
 aliases:["tomas","tomás"]
}
];

const $ = id => document.getElementById(id);
let currentCase=null, student=null, prompts=[], seconds=900, timerHandle=null, startedAt=null, resultData=null;
const screens=["welcome","game","result"];
function show(id){screens.forEach(s=>$(s).classList.toggle("hidden",s!==id));window.scrollTo({top:0,behavior:"smooth"});}
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function startGame(e){
 e.preventDefault();student={name:$("student-name").value.trim(),group:$("student-group").value};
 if(!student.name||!student.group)return;
 currentCase=shuffle(CASES)[0];prompts=[];seconds=900;startedAt=Date.now();
 $("case-title").textContent=`${currentCase.title}`;$("case-subtitle").textContent=`EXPEDIENTE ${currentCase.id} · ${currentCase.level}`;
 $("case-intro").textContent=currentCase.intro;$("mission").textContent=currentCase.mission;
 $("suspects").innerHTML=currentCase.suspects.map(s=>`<div class="suspect"><b>${escapeHtml(s[0])}</b><p>${escapeHtml(s[1])}</p></div>`).join("");
 $("evidence").innerHTML=currentCase.evidence.map((x,i)=>`<div class="evidence-item"><span>E${String(i+1).padStart(2,"0")}</span><div>${escapeHtml(x)}</div></div>`).join("");
 $("answer-suspect").innerHTML='<option value="">Selecciona una persona</option>'+currentCase.suspects.map(s=>`<option value="${escapeHtml(s[0])}">${escapeHtml(s[0])}</option>`).join("");
 $("prompt-text").value="";$("prompt-count").textContent="0";$("remaining").textContent="5 disponibles";$("prompt-log").innerHTML='<li class="empty-log">Todavía no has registrado prompts.</li>';
 $("answer-explanation").value="";$("answer-evidence").value="";
 show("game");updateTimer();clearInterval(timerHandle);timerHandle=setInterval(()=>{seconds--;updateTimer();if(seconds<=0){clearInterval(timerHandle);$("timer").textContent="00:00";$("timer").classList.add("time-up");}},1000);
}
function updateTimer(){const m=Math.floor(seconds/60),s=seconds%60;$("timer").textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;}
function addPrompt(){
 const val=$("prompt-text").value.trim();if(!val){alert("Escribe el prompt que enviaste a ChatGPT.");return;}
 if(prompts.length>=5){alert("Has alcanzado el máximo de 5 prompts.");return;}
 prompts.push(val);$("prompt-text").value="";$("prompt-count").textContent=prompts.length;$("remaining").textContent=`${5-prompts.length} disponibles`;
 $("prompt-log").innerHTML=prompts.map((p,i)=>`<li><b>Prompt ${i+1}:</b> ${escapeHtml(p)}</li>`).join("");
}
function scoreAnswer(e){
 e.preventDefault();clearInterval(timerHandle);
 const selected=$("answer-suspect").value;
 const explanation=$("answer-explanation").value.trim();
 const evidenceText=$("answer-evidence").value.trim();
 const correct=selected.toLocaleLowerCase("es")===currentCase.answer.toLocaleLowerCase("es");
 const explGood=explanation.length>=40 && currentCase.aliases.some(a=>explanation.toLocaleLowerCase("es").includes(a)) || (explanation.length>=60 && /porque|debido|por lo tanto|caus|registro|evidencia/i.test(explanation));
 const proofHits=currentCase.proof.filter(p=>evidenceText.toLocaleLowerCase("es").split(/\W+/).filter(w=>w.length>4).some(w=>p.toLocaleLowerCase("es").includes(w))).length;
 const evidenceScore=Math.min(20,Math.round((proofHits/Math.max(1,currentCase.proof.length))*20));
 const correctScore=correct?35:0;
 const explanationScore=correct&&explGood?20:correct?8:Math.min(8,Math.round(explanation.length/20));
 const promptScore=prompts.length===1?20:prompts.length===2?18:prompts.length===3?15:prompts.length===4?12:prompts.length===5?8:0;
 const timeScore=seconds>600?10:seconds>300?8:seconds>0?5:0;
 const total=Math.min(100,correctScore+explanationScore+evidenceScore+promptScore+timeScore);
 resultData={student,caseId:currentCase.id,caseTitle:currentCase.title,answer:selected,correct,explanation,evidence:evidenceText,prompts:[...prompts],promptCount:prompts.length,secondsRemaining:seconds,score:total,date:new Date().toLocaleString("es-PA"),solution:currentCase};
 $("score").textContent=total;$("result-heading").textContent=correct?"¡Buen trabajo, detective!":"Investigación finalizada";
 $("result-message").textContent=correct?"Identificaste correctamente al responsable. Revisa el análisis para comparar tu teoría con la solución del expediente.":"Tu teoría no coincide con la solución oficial. Revisa las evidencias y aprende del análisis del caso.";
 $("result-icon").textContent=correct?"✓":"!";
 $("score-breakdown").innerHTML=[["Identificación del responsable",correctScore,35],["Explicación de la teoría",explanationScore,20],["Uso de evidencias",evidenceScore,20],["Eficiencia de prompts",promptScore,20],["Tiempo",timeScore,10]].map(x=>`<div class="breakdown-row"><span>${x[0]}</span><b>${x[1]}/${x[2]}</b></div>`).join("");
 $("solution-title").textContent=`Responsable: ${currentCase.answer}`;$("solution-text").textContent=currentCase.explanation;
 $("solution-evidence").innerHTML=currentCase.proof.map(p=>`<li>${escapeHtml(p)}</li>`).join("");
 show("result");
}
function escapeHtml(str){return String(str).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function downloadResult(){
 if(!resultData)return;
 const d=resultData;
 const lines=[
  "COMPROBANTE DE INVESTIGACIÓN - DETECTIVES IA",
  `Estudiante: ${d.student.name}`,`Grupo: ${d.student.group}`,`Fecha: ${d.date}`,
  `Expediente: ${d.caseId} - ${d.caseTitle}`,`Responsable indicado: ${d.answer}`,
  `Respuesta correcta: ${d.correct?"Sí":"No"}`,`Puntuación: ${d.score}/100`,
  `Cantidad de prompts: ${d.promptCount}`,"","EXPLICACIÓN DEL ESTUDIANTE",d.explanation,
  "","EVIDENCIAS PRESENTADAS",d.evidence,"","PROMPTS REGISTRADOS",
  ...d.prompts.map((p,i)=>`${i+1}. ${p}`),"","SOLUCIÓN OFICIAL",d.solution.explanation,
  "","EVIDENCIAS DE LA SOLUCIÓN",...d.solution.proof.map(p=>`- ${p}`)
 ];
 const blob=new Blob(["\ufeff"+lines.join("\n")],{type:"text/plain;charset=utf-8"});
 const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`DetectivesIA_${safeFile(d.student.name)}_${d.caseId}.txt`;a.click();URL.revokeObjectURL(url);
}
function safeFile(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9_-]/gi,"_");}
$("start-form").addEventListener("submit",startGame);
$("add-prompt").addEventListener("click",addPrompt);
$("answer-form").addEventListener("submit",scoreAnswer);
$("download-result").addEventListener("click",downloadResult);
$("play-again").addEventListener("click",()=>{clearInterval(timerHandle);show("welcome");});
