/* WorkClock Help & Manual: painter topics (English and Spanish) and manager topics.
   Loaded before app.js. A topic with guide:true also shows the full score guide. */
window.WC_HELP=[
{
"id": "signin",
"en": {
"t": "Signing in and your PIN",
"k": "login log in password pin forgot name wrong locked paused",
"b": [
"Sign in with your full name exactly as your manager added it (for example “Juan Nuniz”), then your private 4-digit PIN. Capital letters do not matter, but spaces and spelling do.",
"Your PIN is only yours. Do not share it: everything done with it (clock-ins, requests, messages) is recorded under your name.",
"Forgot your PIN? On the sign-in screen tap “Forgot your PIN?”, type your name and send the request. Your manager sets a new PIN and tells you in person. A PIN is never sent by email or text.",
"After too many wrong tries, sign-in is paused for a short time to protect your account. Wait a few minutes and try again, or ask your manager to reset your PIN.",
"If your manager changes your PIN, you are signed out on every phone and must sign in again with the new one.",
"If you were terminated, you can no longer sign in, but your hours and pay stay on record with the company."
]
},
"es": {
"t": "Iniciar sesión y su PIN",
"k": "entrar contraseña pin olvidé nombre equivocado bloqueado pausa",
"b": [
"Inicie sesión con su nombre completo tal como lo registró su gerente (por ejemplo “Juan Nuniz”) y su PIN privado de 4 dígitos. Las mayúsculas no importan, pero los espacios y la ortografía sí.",
"Su PIN es solo suyo. No lo comparta: todo lo que se hace con él (entradas, pedidos, mensajes) queda registrado a su nombre.",
"¿Olvidó su PIN? En la pantalla de inicio toque “¿Olvidó su PIN?”, escriba su nombre y envíe la solicitud. Su gerente le pone un PIN nuevo y se lo dice en persona. El PIN nunca se envía por correo ni por mensaje.",
"Después de varios intentos fallidos, el inicio de sesión se pausa un rato para proteger su cuenta. Espere unos minutos e intente de nuevo, o pida a su gerente que cambie su PIN.",
"Si su gerente cambia su PIN, se cierra su sesión en todos los teléfonos y debe entrar de nuevo con el PIN nuevo.",
"Si fue dado de baja, ya no puede iniciar sesión, pero sus horas y pagos quedan registrados en la empresa."
]
}
},
{
"id": "menu",
"en": {
"t": "The menu, red dots and language",
"k": "menu sidebar spanish english language red dot number sections",
"b": [
"Tap ☰ (top left) to open the menu. It lists every section: Time Clock, Messages, Supplies, Uniforms, Vacation, Performance, My Projects, My Vehicle (only if a vehicle is assigned to you), Job Resources, My Info and Help. The name of the section you are in shows under WorkClock at the top.",
"A red dot on ☰ or a red number next to a section means something needs you: a new message, an answer to a supply, uniform or bonus request, or missing details in My Info. The dot goes away once you open that section.",
"Tap “Español” / “English” at the top right to switch the whole app between Spanish and English. Your choice is remembered on that phone.",
"Sign Out is at the bottom of the menu."
]
},
"es": {
"t": "El menú, los puntos rojos y el idioma",
"k": "menú barra lateral español inglés idioma punto rojo número secciones",
"b": [
"Toque ☰ (arriba a la izquierda) para abrir el menú. Muestra todas las secciones: Reloj, Mensajes, Materiales, Uniformes, Vacaciones, Desempeño, Mis proyectos, Mi vehículo (solo si tiene un vehículo asignado), Recursos de trabajo, Mis datos y Ayuda. El nombre de la sección donde está aparece debajo de WorkClock, arriba.",
"Un punto rojo en ☰ o un número rojo junto a una sección significa que algo lo necesita: un mensaje nuevo, una respuesta a un pedido de materiales, uniformes o bono, o datos que faltan en Mis datos. El punto desaparece al abrir esa sección.",
"Toque “Español” / “English” arriba a la derecha para cambiar toda la aplicación entre español e inglés. Su elección se recuerda en ese teléfono.",
"Cerrar sesión está al final del menú."
]
}
},
{
"id": "clockin",
"page": "clock",
"en": {
"t": "Clock In",
"k": "start shift gps location clock in time best 7:55 forgot late",
"b": [
"Go to Time Clock and tap Clock In when you start work. Allow location (GPS) when your phone asks: your location is saved with the clock-in, and later your clock-out must be near it.",
"Your time starts counting right away. The circle shows how much of an 8-hour day you have done, with your clock-in time and the running time next to it.",
"Best time for your score: your first clock-in of the day between 7:55 and 8:10 am (Monday to Friday) gives full points for on-time clock-in. 7:50–7:55 or 8:10–8:15 gives half; before 7:50 or after 8:15 gives zero. See “How the score works”.",
"Forgot to clock in when you started? Clock in as soon as you remember and tell your manager the real start time: your manager can correct the clock-in time.",
"If the app says location is blocked, open your phone settings, allow location for your browser, then try again."
]
},
"es": {
"t": "Marcar entrada",
"k": "empezar turno gps ubicación entrada hora mejor 7:55 olvidé tarde",
"b": [
"Vaya a Reloj y toque Marcar entrada cuando empiece a trabajar. Permita la ubicación (GPS) cuando el teléfono lo pida: su ubicación se guarda con la entrada y luego su salida debe estar cerca de ese lugar.",
"Su tiempo empieza a contar enseguida. El círculo muestra cuánto lleva de un día de 8 horas, con la hora de entrada y el tiempo corriendo al lado.",
"Mejor hora para su puntaje: su primera entrada del día entre 7:55 y 8:10 am (lunes a viernes) da todos los puntos de entrada a tiempo. 7:50–7:55 o 8:10–8:15 da la mitad; antes de 7:50 o después de 8:15 da cero. Vea “Cómo funciona el puntaje”.",
"¿Olvidó marcar la entrada al empezar? Márquela en cuanto se acuerde y dígale a su gerente la hora real: su gerente puede corregir la hora de entrada.",
"Si la aplicación dice que la ubicación está bloqueada, abra los ajustes del teléfono, permita la ubicación para el navegador e intente de nuevo."
]
}
},
{
"id": "clockout",
"page": "clock",
"en": {
"t": "Clock Out",
"k": "end shift reason distance message clock out early review personal project completed client manager approval doctor emergency forgot",
"b": [
"Tap Clock Out when you finish and allow location again. You must be within the distance your manager set from where you clocked in. If you are too far, the clock-out is refused and sent to your manager to review.",
"Leaving before 8 hours? Choose a reason: Ending shift, Personal reason, Doctor appointment, Emergency, Project completed, Client request or Manager approval. You can add a short message for your manager.",
"Project completed, Client request and Manager approval are sent to your manager, who decides if the day is paid as a full day. Personal reason is paid for the time you actually worked.",
"A normal shift that reaches 7 hours 45 minutes is paid as a full 8 hours.",
"Best for your score: 7.70 to 8.15 paid hours a day, and clock out at the job site.",
"Forgot to clock out? Tell your manager: they close the shift with the real time."
]
},
"es": {
"t": "Marcar salida",
"k": "terminar turno motivo distancia mensaje salida temprano revisión personal proyecto terminado cliente aprobación doctor emergencia olvidé",
"b": [
"Toque Marcar salida al terminar y permita la ubicación otra vez. Debe estar dentro de la distancia que fijó su gerente desde donde marcó la entrada. Si está muy lejos, la salida se rechaza y se envía a su gerente para revisión.",
"¿Se va antes de 8 horas? Elija un motivo: Fin del turno, Motivo personal, Cita médica, Emergencia, Proyecto terminado, Solicitud del cliente o Aprobación del gerente. Puede agregar un mensaje corto para su gerente.",
"Proyecto terminado, Solicitud del cliente y Aprobación del gerente se envían a su gerente, que decide si el día se paga completo. Motivo personal se paga por el tiempo que realmente trabajó.",
"Un turno normal que llega a 7 horas 45 minutos se paga como 8 horas completas.",
"Lo mejor para su puntaje: entre 7.70 y 8.15 horas pagadas por día, y marcar la salida en el lugar del trabajo.",
"¿Olvidó marcar la salida? Avise a su gerente: él cierra el turno con la hora real."
]
}
},
{
"id": "week",
"page": "clock",
"en": {
"t": "Weekly Summary and pay",
"k": "hours week earned paid deduction pay calendar uniform denied waiting approval",
"b": [
"Weekly Summary shows each day of the week with your paid hours, the week total and what you earned. Use ‹ › or the calendar to see other weeks.",
"Boxes at the top show clock-outs that were denied (outside the area) and days waiting for your manager’s approval. Once your manager decides, the day shows the hours that are paid.",
"Each day is paid at the hourly rate you had that day, so a raise starts from its date and never changes earlier weeks.",
"If you got a uniform you are paying for, the week also shows “Uniform deduction” and “Week pay” (what you are paid after the deduction)."
]
},
"es": {
"t": "Resumen semanal y pago",
"k": "horas semana ganado pagado descuento pago calendario uniforme rechazada espera aprobación",
"b": [
"El Resumen semanal muestra cada día de la semana con sus horas pagadas, el total de la semana y lo que ganó. Use ‹ › o el calendario para ver otras semanas.",
"Los recuadros de arriba muestran salidas rechazadas (fuera del área) y días que esperan la aprobación de su gerente. Cuando su gerente decide, el día muestra las horas que se pagan.",
"Cada día se paga a la tarifa por hora que tenía ese día; un aumento empieza en su fecha y nunca cambia semanas anteriores.",
"Si recibió un uniforme que usted paga, la semana también muestra “Descuento de uniforme” y “Pago de la semana” (lo que recibe después del descuento)."
]
}
},
{
"id": "report",
"page": "clock",
"en": {
"t": "My Report and my locations",
"k": "report history months days earnings range locations map",
"b": [
"At the bottom of Time Clock, tap Show on My Report to see your working days, hours and earnings over a longer time. Tap Last 3, 6 or 12 months, or choose a From and To date and tap View report. You see a month-by-month total and every working day.",
"Clock In / Clock Out Locations shows where each of your clock-ins and clock-outs was recorded, so you can check them."
]
},
"es": {
"t": "Mi reporte y mis ubicaciones",
"k": "reporte historial meses días ganancias rango ubicaciones mapa",
"b": [
"Al final de Reloj, toque Mostrar en Mi reporte para ver sus días trabajados, horas y ganancias en un periodo más largo. Toque Últimos 3, 6 o 12 meses, o elija una fecha Desde y Hasta y toque Ver reporte. Verá el total de cada mes y cada día trabajado.",
"Ubicaciones de entrada y salida muestra dónde se registró cada una de sus entradas y salidas, para que pueda revisarlas."
]
}
},
{
"id": "messages",
"page": "messages",
"en": {
"t": "Messages",
"k": "messages chat manager team group coworker photo pdf seen ticks unread back",
"b": [
"Messages opens a list: Manager (private, only you and your manager), Team group (all painters and the manager) and each coworker for a one-to-one chat. A red number shows unread messages.",
"Tap a chat to open it and ‹ to go back to the list. Type at the bottom and tap Send.",
"Tap the camera to send a photo or a PDF (for example a picture of the job). Tap a photo to see it full size.",
"One grey ✓ = sent; two blue ✓✓ = read. In the Team group, “Seen by 3” shows how many people have read your message.",
"Your manager can read the chats between painters, so keep them about work and respectful."
]
},
"es": {
"t": "Mensajes",
"k": "mensajes chat gerente grupo equipo compañero foto pdf visto palomitas no leídos atrás",
"b": [
"Mensajes abre una lista: Gerente (privado, solo usted y su gerente), Grupo del equipo (todos los pintores y el gerente) y cada compañero para un chat uno a uno. Un número rojo muestra los mensajes sin leer.",
"Toque un chat para abrirlo y ‹ para volver a la lista. Escriba abajo y toque Enviar.",
"Toque la cámara para enviar una foto o un PDF (por ejemplo una foto del trabajo). Toque una foto para verla en grande.",
"Una ✓ gris = enviado; dos ✓✓ azules = leído. En el Grupo del equipo, “Visto por 3” indica cuántas personas leyeron su mensaje.",
"Su gerente puede leer los chats entre pintores; manténgalos sobre el trabajo y con respeto."
]
}
},
{
"id": "supplies",
"page": "supplies",
"en": {
"t": "Requesting supplies",
"k": "supplies manager list full list request tools return type tabs consumables accessories search add something not on the list note",
"b": [
"Open Supplies and choose ★ Manager list (the items your manager picked for you) or Full list (every item). The Full list has tabs by type: Consumables, Painting accessories and Tools & equipment.",
"Search finds any item in the list you are on. Use + / − to choose how many of each.",
"Something missing? Type it under “Something not on the list?” and tap Add. It goes with your request.",
"Add a note if you like (for example the job it is for), then tap Send request. Your manager approves it and hands it out.",
"Items marked “return when job ends” are company equipment (tools, ladders, frames, poles, drop cloths…). The ones you have are listed at the top under “Company equipment you have”. Give them back when your job ends."
]
},
"es": {
"t": "Pedir materiales",
"k": "materiales lista del gerente lista completa pedido herramientas devolver pestañas consumibles accesorios buscar agregar algo que no está nota",
"b": [
"Abra Materiales y elija ★ Lista del gerente (lo que su gerente eligió para usted) o Lista completa (todo). La Lista completa tiene pestañas por tipo: Consumibles, Accesorios de pintura y Herramientas y equipo.",
"La búsqueda encuentra cualquier artículo de la lista donde está. Use + / − para elegir cuántos de cada uno.",
"¿Falta algo? Escríbalo en “¿Algo que no está en la lista?” y toque Agregar. Va con su pedido.",
"Agregue una nota si quiere (por ejemplo para qué trabajo es) y toque Enviar pedido. Su gerente lo aprueba y se lo entrega.",
"Lo marcado “devolver al terminar” es equipo de la empresa (herramientas, escaleras, marcos, extensiones, lonas…). Lo que usted tiene aparece arriba en “Equipo de la empresa que usted tiene”. Devuélvalo cuando termine su trabajo."
]
}
},
{
"id": "status",
"page": "supplies",
"en": {
"t": "Request status: Requested, Approved, Delivered",
"k": "status approved delivered rejected cancel requested waiting history",
"b": [
"Requested: your manager has your request.",
"Approved: your manager accepted it and will hand it to you.",
"Delivered: you received it. It shows how many you got (your manager may give fewer than you asked).",
"Rejected: not approved; your manager may leave a note explaining why.",
"While a request is still Requested you can cancel it. Your past requests stay listed under My requests."
]
},
"es": {
"t": "Estado del pedido: Pedido, Aprobado, Entregado",
"k": "estado aprobado entregado rechazado cancelar pedido espera historial",
"b": [
"Pedido: su gerente tiene su pedido.",
"Aprobado: su gerente lo aceptó y se lo entregará.",
"Entregado: usted lo recibió. Muestra cuántos recibió (su gerente puede dar menos de lo pedido).",
"Rechazado: no fue aprobado; su gerente puede dejar una nota explicando por qué.",
"Mientras un pedido esté en Pedido puede cancelarlo. Sus pedidos anteriores quedan en Mis pedidos."
]
}
},
{
"id": "uniforms",
"page": "uniforms",
"en": {
"t": "Uniforms: free and paid, sizes and cost",
"k": "uniform shirt t-shirt trousers pants jacket hoodie size price cost deduction free paid limit left year",
"b": [
"Open Uniforms and first choose the tab: Free (from the company) or Paid (I buy it).",
"Free: the company gives a set number of each item free per year. Each item shows how many free you have left this year. Every limit starts again on January 1. When none are left, use Paid.",
"Paid: each item shows its price. When your manager delivers it, the cost is taken off your pay that week (you see it in Weekly Summary).",
"For each item you need, tap a size (XS to XXL) and use + / − for how many. Add a note if you like (for example “my jacket is torn”) and tap Send request.",
"Your manager may change the number before approving. My requests shows each request with a Free or Paid tag and its status: Requested, Approved, Delivered or Rejected."
]
},
"es": {
"t": "Uniformes: gratis y pagados, tallas y costo",
"k": "uniforme camisa camiseta pantalón chaqueta sudadera talla precio costo descuento gratis pagado límite quedan año",
"b": [
"Abra Uniformes y primero elija la pestaña: Gratis (de la compañía) o Pagado (yo lo compro).",
"Gratis: la compañía da un número fijo de cada prenda gratis por año. Cada prenda muestra cuántas gratis le quedan este año. Todos los límites empiezan de nuevo el 1 de enero. Cuando no le queden, use Pagado.",
"Pagado: cada prenda muestra su precio. Cuando su gerente se la entrega, el costo se descuenta de su pago esa semana (lo ve en el Resumen semanal).",
"Para cada prenda que necesite, toque una talla (XS a XXL) y use + / − para cuántas. Agregue una nota si quiere (por ejemplo “mi chaqueta está rota”) y toque Enviar pedido.",
"Su gerente puede cambiar la cantidad antes de aprobar. Mis pedidos muestra cada pedido con la etiqueta Gratis o Pagado y su estado: Pedido, Aprobado, Entregado o Rechazado."
]
}
},
{
"id": "vacation",
"page": "vacation",
"en": {
"t": "Vacation",
"k": "vacation unavailable bonus",
"b": [
"Vacation is unavailable right now: from Nov 30, 2026 it was replaced by the weekly performance bonus. See Performance to check and request your bonus.",
"Hours you earned before that date are kept on record."
]
},
"es": {
"t": "Vacaciones",
"k": "vacaciones no disponible bono",
"b": [
"Las vacaciones no están disponibles por ahora: desde el 30 de nov. de 2026 se reemplazaron por el bono semanal de desempeño. Vea Desempeño para revisar y pedir su bono.",
"Las horas que ganó antes de esa fecha quedan registradas."
]
}
},
{
"id": "performance",
"page": "performance",
"en": {
"t": "My performance: weekly, monthly, yearly",
"k": "performance score weekly monthly yearly bars breakdown improve tap bar days",
"b": [
"Performance has three tabs: Weekly (one Monday–Friday week), Monthly and Yearly. Use ‹ › to move to another week, month or year.",
"The circle shows your score from 0 to 100 and its rating (Excellent, Good, Average, Needs improvement or Poor). Next to it you see how it compares with the week before.",
"Performance breakdown has six numbered bars, in the same order as the six rules: 1 Clock-in, 2 Hours, 3 Location, 4 Manager evaluation, 5 Attendance/Absence, 6 Quality/Complaints. Green is very good (90%+), orange OK, red needs work (under 60%).",
"Tap a bar to see why. Bars 1, 2 and 3 show every day with your first clock-in or paid hours and whether the day was Full, Half or Zero. Days your manager marked (for example Paid leave) are labelled.",
"Areas to improve lists where you lost points, biggest first, with what happened and what to do.",
"Weekly shows each day of the week; Monthly shows each week of the month with the bonus it earned; Yearly shows each month and your rank.",
"“How your score works” at the bottom has the six rules and the best way to get full points. The full explanation is in the Help topic “How the score works”."
]
},
"es": {
"t": "Mi desempeño: semanal, mensual, anual",
"k": "desempeño puntaje semanal mensual anual barras detalle mejorar tocar barra días",
"b": [
"Desempeño tiene tres pestañas: Semanal (una semana de lunes a viernes), Mensual y Anual. Use ‹ › para ir a otra semana, mes o año.",
"El círculo muestra su puntaje de 0 a 100 y su clasificación (Excelente, Bueno, Promedio, Necesita mejorar o Desempeño bajo). Al lado ve cómo va comparado con la semana anterior.",
"El Detalle del desempeño tiene seis barras numeradas, en el mismo orden que las seis reglas: 1 Entrada, 2 Horas, 3 Lugar, 4 Evaluación del gerente, 5 Asistencia/Ausencia, 6 Calidad/Quejas. Verde es muy bien (90%+), naranja regular, rojo por mejorar (menos de 60%).",
"Toque una barra para ver por qué. Las barras 1, 2 y 3 muestran cada día con su primera entrada o sus horas pagadas y si el día fue Completo, Medio o Cero. Los días que marcó su gerente (por ejemplo Permiso pagado) tienen una etiqueta.",
"Qué mejorar muestra dónde perdió puntos, lo más grande primero, con lo que pasó y qué hacer.",
"Semanal muestra cada día de la semana; Mensual muestra cada semana del mes con el bono que ganó; Anual muestra cada mes y su lugar.",
"“Cómo funciona su puntaje” al final tiene las seis reglas y la mejor forma de tener todos los puntos. La explicación completa está en el tema de Ayuda “Cómo funciona el puntaje”."
]
}
},
{
"id": "score",
"page": "performance",
"guide": true,
"en": {
"t": "How the score works (all the rules)",
"k": "score rules clock-in 7:55 8:10 hours 7.70 8.15 location evaluation absence complaints touch-ups marks bonus classification percent",
"b": [
"Every rule, with its tables: what gives full, half or zero points, how days are added up, how leave days count, and how the bonus is worked out."
]
},
"es": {
"t": "Cómo funciona el puntaje (todas las reglas)",
"k": "puntaje reglas entrada 7:55 8:10 horas 7.70 8.15 lugar evaluación ausencia quejas retoques marcas bono clasificación porcentaje",
"b": [
"Todas las reglas, con sus tablas: qué da puntos completos, medios o cero, cómo se suman los días, cómo cuentan los días de permiso y cómo se calcula el bono."
]
}
},
{
"id": "bonus",
"page": "performance",
"en": {
"t": "My bonus and how to request it",
"k": "bonus request every 3 months ready to request approved denied 0.65 rate pay",
"b": [
"Every workday earns bonus: at 100% a full week = the bonus hours your manager set (0.65 hours of your pay to start, about 2.6 hours a month). A lower score earns less; days marked No show, Absent or Unpaid leave earn nothing.",
"My bonus shows what is Ready to request (with the work days it covers), This month so far and This week so far, each next to what you would have at 100%.",
"You can request your bonus once every 3 months: tap Request my bonus (add a note if you like). The date you can next ask is shown when you cannot ask yet.",
"Your request shows Requested, then Approved (with the amount, which your manager may adjust) or Denied with your manager’s note. A red dot in the menu tells you when your manager answers."
]
},
"es": {
"t": "Mi bono y cómo pedirlo",
"k": "bono pedir cada 3 meses listo para pedir aprobado negado 0.65 tarifa pago",
"b": [
"Cada día de trabajo gana bono: al 100% una semana completa = las horas de bono que fijó su gerente (0.65 horas de su pago al principio, unas 2.6 horas al mes). Con menos puntaje gana menos; los días marcados No se presentó, Ausente o Permiso sin pago no ganan nada.",
"Mi bono muestra lo que está Listo para pedir (con los días de trabajo que cubre), Este mes hasta ahora y Esta semana hasta ahora, cada uno junto a lo que tendría al 100%.",
"Puede pedir su bono una vez cada 3 meses: toque Pedir mi bono (agregue una nota si quiere). Cuando todavía no puede, se muestra la fecha desde la que puede pedirlo.",
"Su pedido muestra Pedido, luego Aprobado (con el monto, que su gerente puede ajustar) o Negado con la nota de su gerente. Un punto rojo en el menú le avisa cuando su gerente responde."
]
}
},
{
"id": "projects",
"page": "projects",
"en": {
"t": "My Projects",
"k": "projects jobs calendar address map crew start finish work order days",
"b": [
"My Projects shows a calendar of the jobs you are assigned to, on the days you work on them. Use ‹ › to change the month.",
"Tap a job to see the address (tap it to open the map), the project dates, your own days if they are different, who else is on the crew, notes, and the work order (link or files).",
"If a job is missing or the days are wrong, message your manager."
]
},
"es": {
"t": "Mis proyectos",
"k": "proyectos trabajos calendario dirección mapa equipo inicio fin orden días",
"b": [
"Mis proyectos muestra un calendario de los trabajos que tiene asignados, en los días que trabaja en ellos. Use ‹ › para cambiar de mes.",
"Toque un trabajo para ver la dirección (tóquela para abrir el mapa), las fechas del proyecto, sus propios días si son distintos, quién más está en el equipo, notas y la orden de trabajo (enlace o archivos).",
"Si falta un trabajo o los días no están bien, escriba a su gerente."
]
}
},
{
"id": "vehicle",
"page": "vehicle",
"en": {
"t": "My Vehicle",
"k": "vehicle truck van car plate vin maintenance registration inspection",
"b": [
"If a company vehicle is assigned to you, My Vehicle appears in the menu.",
"It shows the year, make, model, plate and VIN, the registration and inspection dates, and the maintenance history (date, work done and mileage).",
"Tell your manager about any problem with the vehicle or when a date is coming up."
]
},
"es": {
"t": "Mi vehículo",
"k": "vehículo camioneta carro placa vin mantenimiento registro inspección",
"b": [
"Si tiene asignado un vehículo de la compañía, Mi vehículo aparece en el menú.",
"Muestra el año, la marca, el modelo, la placa y el VIN, las fechas de registro e inspección y el historial de mantenimiento (fecha, trabajo hecho y millaje).",
"Avise a su gerente de cualquier problema con el vehículo o cuando se acerque una fecha."
]
}
},
{
"id": "resources",
"page": "resources",
"en": {
"t": "Job Resources",
"k": "handbook sop documents pdf rules procedure safety forms training",
"b": [
"Job Resources has the company documents, grouped by category: Employee Handbook, SOP (Standard Operating Procedure), Safety, Forms, Training and others.",
"Tap a document to open it. They explain the job and how we work; read them when you start and whenever they are updated."
]
},
"es": {
"t": "Recursos de trabajo",
"k": "manual sop documentos pdf reglas procedimiento seguridad formularios capacitación",
"b": [
"Recursos de trabajo tiene los documentos de la empresa, por categoría: Manual del empleado, SOP (Procedimiento operativo estándar), Seguridad, Formularios, Capacitación y otros.",
"Toque un documento para abrirlo. Explican el trabajo y cómo trabajamos; léalos al empezar y cada vez que se actualicen."
]
}
},
{
"id": "info",
"page": "info",
"en": {
"t": "My Info",
"k": "personal details address phone ssn licence emergency contact name change request locked waiting",
"b": [
"Fill in your date of birth, address, phone, email, SSN, driver’s licence photo and emergency contact, then tap Save my info. A red dot shows while something is missing.",
"Only you and your manager can see these details. Your SSN and licence photo are stored encrypted.",
"Your name is set by your manager; only they can change it.",
"Once saved, your details are locked. To fix one, tap Request a change, change it and Save: your manager approves or rejects it. Until then it shows as waiting."
]
},
"es": {
"t": "Mis datos",
"k": "datos personales dirección teléfono ssn licencia contacto emergencia nombre pedir cambio bloqueado espera",
"b": [
"Complete su fecha de nacimiento, dirección, teléfono, correo, SSN, foto de la licencia de conducir y contacto de emergencia, y toque Guardar mis datos. Un punto rojo aparece mientras falte algo.",
"Solo usted y su gerente pueden ver estos datos. Su SSN y la foto de la licencia se guardan cifrados.",
"Su nombre lo pone su gerente; solo él puede cambiarlo.",
"Una vez guardados, sus datos quedan bloqueados. Para corregir uno, toque Pedir un cambio, cámbielo y guarde: su gerente lo aprueba o lo rechaza. Mientras tanto aparece como en espera."
]
}
},
{
"id": "trouble",
"en": {
"t": "Something looks wrong",
"k": "problem wrong hours error not loading location blocked help support",
"b": [
"Hours or pay look wrong: check Weekly Summary for days waiting for approval or denied clock-outs, then message your manager with the day.",
"The app does not load or shows an error: check your internet, then pull down to refresh or close and open the page again.",
"Location will not work: allow location for your browser in your phone settings and make sure GPS is on.",
"Anything else: write to your manager in Messages."
]
},
"es": {
"t": "Algo no se ve bien",
"k": "problema horas incorrectas error no carga ubicación bloqueada ayuda",
"b": [
"Las horas o el pago no se ven bien: revise el Resumen semanal por días en espera de aprobación o salidas rechazadas, y luego escriba a su gerente con el día.",
"La aplicación no carga o muestra un error: revise su internet, luego deslice hacia abajo para actualizar o cierre y abra la página de nuevo.",
"La ubicación no funciona: permita la ubicación para el navegador en los ajustes del teléfono y verifique que el GPS esté encendido.",
"Cualquier otra cosa: escriba a su gerente en Mensajes."
]
}
},
{
"id": "privacy",
"en": {
"t": "Privacy and signing out",
"k": "privacy sign out logout security shared phone",
"b": [
"Your time, earnings and location records are private to your login.",
"On a shared phone, open the menu and tap Sign Out when you finish."
]
},
"es": {
"t": "Privacidad y cerrar sesión",
"k": "privacidad cerrar sesión salir seguridad teléfono compartido",
"b": [
"Sus registros de tiempo, ganancias y ubicación son privados para su inicio de sesión.",
"En un teléfono compartido, abra el menú y toque Cerrar sesión al terminar."
]
}
}
];
window.WC_MGR_HELP=[
{
"sec": "Getting started",
"items": [
{
"id": "m-nav",
"t": "Getting around the manager portal",
"k": "menu sidebar sections navigation burger header log out",
"b": [
"The menu has: Dashboard, Attendance, Messages, Vacations, Supplies, Uniforms, Performance, Employees, Resources, Vehicles, Projects and Help. On a large screen the sections are links in the black header; on a phone or tablet tap ☰. The section you are in shows under WorkClock at the top.",
"Red numbers next to a section show what is waiting there (requests, unread messages, change requests). The browser tab title shows the total, for example “(2)”.",
"Pages with two parts use tabs at the top (for example Employees and Employee Records). The selected tab is white on a darker box.",
"Log Out is in the header, or at the bottom of the menu on a phone or tablet."
]
},
{
"id": "m-notify",
"t": "Notification bell",
"k": "notification bell alert new count seen clear attendance not clocked in low stock requests",
"b": [
"The bell at the top left lists everything waiting for you: messages, supply and uniform requests, bonus requests, My Info changes, shifts to approve, clock-outs outside the area, low stock, painters not clocked in, evaluations due and vehicle papers.",
"Tap a line to go straight to that section. Each notice also stays in its own section (for example low stock at the top of Supplies, vehicle papers on Vehicles, evaluations due on Performance).",
"The red number counts what you have not seen yet. Opening the bell clears it until something new arrives. This is remembered per browser, so your phone and your computer each keep their own count."
]
},
{
"id": "m-dates",
"t": "Date filters: Weekly, Monthly, Yearly, Custom dates",
"k": "date bar week month year custom range filter previous next",
"b": [
"Many cards have a date bar. Weekly shows one Monday–Friday week, Monthly one month, Yearly one year; use ‹ › to move. Not every card has every option.",
"Custom dates: pick a From and a To date, then tap Show.",
"Each card has its own date bar, so changing one does not change the others. The Dashboard week (Weekly Paid Hours) is separate and drives the tiles and Shift Details."
]
},
{
"id": "m-tabs",
"t": "Tabs, search and lists",
"k": "tabs search filter current terminated manager list",
"b": [
"Search boxes filter the list as you type; clear the box to see everything again.",
"Long lists are split into tabs so they stay short: for example Performance has Current painters and Terminated, Supplies has the Manager list and the types, Bonus Requests has Requested, Approved, Denied and All.",
"Terminated people are kept on record but moved out of the way: they only show for periods they worked in, or when you search their name."
]
}
]
},
{
"sec": "Dashboard",
"items": [
{
"id": "m-tiles",
"t": "Dashboard tiles",
"k": "tiles active employees paid hours payroll rejected live clocked in approval not clocked in",
"b": [
"The tiles show, for the selected week: active employees, paid hours, payroll, rejected clock-outs, who is clocked in right now, shifts waiting for your approval and painters not clocked in today.",
"Tap a tile to jump to what it summarises. Not clocked in today opens the Attendance page.",
"Change the week in Weekly Paid Hours: the tiles and Shift Details follow it."
]
},
{
"id": "m-weekly",
"t": "Weekly Paid Hours & Earnings",
"k": "weekly hours earnings wage payroll week calendar raise rate mark day",
"b": [
"One row per employee with paid hours for each day, the week total and earnings. Use ‹ › or the calendar to change the week.",
"Each day is paid at the rate in effect that day, so a raise never changes earlier weeks. When a week mixes two rates, both show under the earnings.",
"Changing the Wage box here starts the new rate today (you are asked to confirm). To start it on another date, use Employees → Give a raise.",
"Tap any Monday–Friday cell to mark the day (No show, Absent, Unpaid, Paid or Approved leave) or clear a mark. Marks show on the cell and in Shift Details; they change only the performance score and bonus, never pay.",
"Terminated employees appear only in weeks they worked."
]
},
{
"id": "m-deduct",
"t": "Uniform deductions on the weekly pay",
"k": "deduction uniform pay net owed weekly reminder",
"b": [
"When you deliver uniforms that a painter is buying, the cost is counted in the week you delivered them.",
"An orange notice on Weekly Paid Hours lists who to deduct and how much. In the Earnings column you see the deduction and “Pay” (earnings minus the deduction).",
"If the deduction is more than that week’s earnings, it shows “Pay $0.00 · $X still owed”. Free uniforms are never deducted."
]
},
{
"id": "m-shifts",
"t": "Shift Details",
"k": "shift details day clock-ins search review location open carried marked",
"b": [
"One row per employee for the selected week. Tap a day to see that day’s clock-ins and clock-outs, locations, reasons and notes.",
"Pick a single day or search an employee to narrow the list; Clear resets.",
"Labels on a day: “review” needs your decision, “location” means the clock-out was outside the allowed area, “open” is a shift still running, “carried” continues from the day before. Marked days (No show, Absent, leave) show their mark, and an empty weekday can be marked from here."
]
},
{
"id": "m-approve",
"t": "Approving shifts (manager approval required)",
"k": "approve full actual adjust hours custom review pending early leave reason project client",
"b": [
"Some clock-outs wait for you: leaving early with Project completed, Client request or Manager approval, or clocking out outside the allowed area.",
"Approve full pays the full-day hours shown on the button (normally 8). Approve actual pays the hours really worked. Adjust hours sets the exact paid hours with a note.",
"If a shift runs across more than one day (usually a missed clock-out), correct the clock-out in Adjust hours so the hours land on the right day.",
"Personal reason, Doctor appointment, Emergency and Ending shift are paid from the time actually worked and do not wait for you."
]
},
{
"id": "m-clockin",
"t": "Correcting a clock-in time",
"k": "correct clock-in start time late forgot to clock in edit",
"b": [
"If someone started work before they clocked in, find their running shift in Shift Details and tap “Edit clock-in time”.",
"Choose the actual start time (or a quick option) and save. The shift stays open and keeps running from the corrected time. The change is kept in the history."
]
},
{
"id": "m-rejected",
"t": "Rejected Clock-Out Attempts",
"k": "rejected clock out outside area distance location map",
"b": [
"Lists clock-outs made outside the allowed area, with the distance and a map link.",
"The shift is stopped at that moment and sent to Shift Details for your review. That day also gets zero for clock-out location in the performance score, unless you adjust it."
]
},
{
"id": "m-force",
"t": "Manager Force Clock Out",
"k": "force clock out forgot open shift close",
"b": [
"Use this when an employee forgot to clock out, or for a shift that is still open.",
"Choose the employee’s open shift, the real clock-out date and time, and how to pay: actual hours, 8 hours, or custom paid hours. Add a note, then tap Force Clock Out."
]
},
{
"id": "m-report",
"t": "Employee Report",
"k": "report employee history months days earnings range",
"b": [
"Type an employee’s name, choose a period (or custom dates) and tap View report to see month-by-month totals and every working day with hours and earnings."
]
},
{
"id": "m-settings",
"t": "Settings",
"k": "settings radius miles minimum paid hours max employees retention cleanup password",
"b": [
"Clock-out radius (miles): how far from the clock-in spot a clock-out is allowed. The default is 3 miles.",
"Minimum paid hours: a normal shift reaching 7 hours 45 minutes is paid as 8 hours; approved exception reasons can also be paid at 8 hours.",
"Maximum active employees limits how many can be active at once.",
"Data retention: shifts and records older than the number of months you choose are deleted each night. Use “Check what would be removed” before “Run cleanup now”.",
"Manager Password: enter your current password and the new one twice."
]
}
],
"page": "dashboard"
},
{
"sec": "Attendance",
"items": [
{
"id": "m-marks",
"t": "Attendance: not clocked in today, marking a day",
"k": "not clocked in no show absent unpaid paid leave approved leave mark day attendance",
"b": [
"After 8:15 am, Monday to Friday, the Attendance page (and the Dashboard tile) lists painters who have not clocked in or been marked today. The bell shows it too.",
"Choose how to mark each day: No show (absent without notice), Absent (with notice), Unpaid leave, Paid leave or Approved leave.",
"No show, Absent and Unpaid leave give zero for that day in the score and no bonus; a No show also counts as an absence without notice. Paid and Approved leave give full points for the day.",
"You can also mark or clear any weekday from Weekly Paid Hours, Shift Details or Performance → Details. Marks never change pay or hours."
]
}
],
"page": "attendance"
},
{
"sec": "Messages",
"items": [
{
"id": "m-chat",
"t": "Messages: painters, team group and painter chats",
"k": "messages chat team group photo everyone painter chats history read only seen ticks unread",
"b": [
"Messages lists the Team group at the top, then every painter. Tap one to open it. A red number shows unread messages.",
"Team group: all painters and you. Everyone sees the text and photos; under your messages “Seen by 3” tells you how many have read them.",
"In a painter’s own conversation: one grey ✓ = sent, two blue ✓✓ = read. Tap the camera to send a photo or PDF. Message everyone sends the same message into each painter’s own conversation.",
"Painters can also message each other one to one. Open Painter chats (history, read only) at the bottom of the list to read any of those conversations; you cannot write in them. Each time you open one it is recorded in the history."
]
}
],
"page": "messages"
},
{
"sec": "Vacations",
"items": [
{
"id": "m-vac",
"t": "Vacation (unavailable right now)",
"k": "vacation unavailable bonus balance past records",
"b": [
"Vacation is unavailable right now: from Nov 30, 2026 it was replaced by the weekly performance bonus (see Performance). Hours earned before that date are kept.",
"On the Vacations page tap Show past vacation records to see balances, requests and history."
]
},
{
"id": "m-elig",
"t": "First-year rule, start date and earlier hours",
"k": "eligible first full year start date joined before workclock opening hours",
"b": [
"Paid vacation could be used after the first full year from the job start date. Start dates are set in Employee Records.",
"For someone who joined before WorkClock, the start date and “Vacation hours earned before WorkClock” in their record are added to the total."
]
},
{
"id": "m-vactaken",
"t": "Past vacation requests and history",
"k": "record taken vacation history request approve deny pending manager adjust correction",
"b": [
"Past records still show requests (Approved or Denied with your note) and Vacation History: who took vacation, when and how many hours, with its own date bar.",
"Manager adjust (+/−) fixes a mistake: 8 adds 8 hours, -8 takes 8 away, with a reason."
]
}
],
"page": "vacations"
},
{
"sec": "Supplies",
"items": [
{
"id": "m-supreq",
"t": "Supply requests: Requested, Approved, Delivered",
"k": "supply request approve deliver reject note custom item stock history often already has",
"b": [
"Requested: new requests from painters. Tap Approve to accept, or Reject (add a note the painter will see).",
"When you hand the supplies over, tap Mark delivered. You can lower the amounts in the Deliver boxes first. Only delivered amounts come off your stock.",
"Items marked “Not on the list” are things the painter typed in; they are not stocked, so delivering them does not change stock.",
"Under each item you see how often that painter asked for it and what was delivered this month; “Asks often” is in red, and “Already has…” in orange for returnable equipment they still hold.",
"Requested and Approved always show everything open; the date bar chooses which Delivered and Rejected requests you see."
]
},
{
"id": "m-suplow",
"t": "Low stock notice",
"k": "low stock alert minimum red notice bell",
"b": [
"A red notice at the top of Supplies (and in the bell) lists supply items and uniform items below their minimum to keep.",
"Items set to On demand never give an alert. Restock, or change the minimum, to clear it."
]
},
{
"id": "m-supstock",
"t": "Supplies stock: Manager list, types, minimum, On demand",
"k": "stock items manager list full list minimum on demand returnable add edit consumables accessories tools",
"b": [
"Tap Show items. The first tab is your ★ Manager list; the others are the full list by type: Consumables, Painting accessories, Tools & equipment.",
"Tap ☆ Manager list on any item to add it to your list (★ In Manager list to take it off). New items can go straight into it with + Add item → In the Manager list. Painters choose your Manager list or the Full list when they ask.",
"Min / On demand: with Min, type the number to keep at least; below it you get an alert. On demand = not stocked, bought when asked, no alert.",
"Edit changes the name, category, unit, quantity, full stock, whether it is company equipment to return, and whether painters can request it."
]
},
{
"id": "m-returns",
"t": "Company equipment to return",
"k": "returnable return equipment tools ladder lost damaged terminated repeat",
"b": [
"Items marked returnable (tools, ladders, roller frames, poles, canvas drop cloths, power tools…) are listed under the painter in Company Equipment to Return when you deliver them.",
"Record a return with how many and what happened: Returned good (goes back on the shelf), Returned damaged, Lost, Not returned, Retired or Transferred.",
"Painters who left the company are listed first; Copy list gives a checklist. Nothing is deducted from pay."
]
},
{
"id": "m-usage",
"t": "Supplies Usage Comparison",
"k": "usage comparison chart painter asked delivered month average line",
"b": [
"A monthly chart with one column per painter. Switch between Asked for and Delivered, and use ‹ › to change the month.",
"The red dashed line is the average you set (30 to start). Change the number next to Average line at and tap Save; bars above it turn red."
]
},
{
"id": "m-suphist",
"t": "Stock History",
"k": "stock history log changes audit",
"b": [
"Every change to a stock amount: what you set and what was delivered to whom. Use the date bar to choose the period. Entries cannot be edited or deleted."
]
}
],
"page": "supplies"
},
{
"sec": "Uniforms",
"items": [
{
"id": "m-unireq",
"t": "Free and paid uniform requests",
"k": "uniform request free paid approve deliver reject change quantity deduction",
"b": [
"Painters choose Free or Paid when they ask. Free requests are limited per painter per calendar year; paid ones are deducted from pay the week you deliver them.",
"Before you approve or deliver, you can change the number next to each item (0 removes it).",
"Approve, then Mark delivered when you hand it over; or Reject with an optional note. The painter sees each step."
]
},
{
"id": "m-uniinv",
"t": "Uniform Inventory: all sizes at once, minimum, On demand",
"k": "uniform inventory stock sizes count delivery minimum on demand last updated",
"b": [
"Tap an item name to enter every size in one window (Count on the shelf, or Add a delivery), then Approve. Or tap one number to change one size.",
"Min / On demand works like supplies: below the minimum (all sizes together) you get an alert in Supplies and the bell. On demand items can be delivered without stock.",
"Each item shows when it was last counted, and its start, received, handed out and end amounts for the chosen dates."
]
},
{
"id": "m-uniprice",
"t": "Prices and free limits",
"k": "uniform prices cost change free limit per year blocked january",
"b": [
"Prices & Free Limits (last on the page): change each item’s price for paid requests. A request keeps the price it had when it was sent.",
"Free per painter: the most of each item one painter can get free per calendar year. Free requests already waiting count toward it. Every limit starts again on January 1.",
"When a painter reaches the limit, free requests for that item are blocked and they must send a paid request. Set 0 to never give that item free. Tap Save prices & limits."
]
}
],
"page": "uniforms"
},
{
"sec": "Performance",
"items": [
{
"id": "m-perf",
"t": "Performance page: weekly, monthly, yearly, current and terminated",
"k": "performance weekly monthly yearly view tabs current terminated search table columns",
"b": [
"Weekly shows one Monday–Friday week, Monthly one month and Yearly every month of the year with a rank. Use ‹ › to move.",
"Current painters and Terminated are separate tabs. Terminated painters only show for a week, month or year they worked in (or when you search their name), so the list does not get longer every year.",
"The columns follow the six rules in order: 1 On-time clock-in, 2 Daily paid hours, 3 Clock-out location, 4 Manager evaluation, 5 Attendance/Absence (absent without notice), 6 Quality/Complaints (complaints & touch-ups), then the Total, the bonus and Details.",
"In Weekly, clock-in, hours and location are the average of that week’s days. Evaluation, absence and complaints are monthly: changing them in the week view changes the whole month. A week that crosses two months belongs to the month of its Thursday."
]
},
{
"id": "m-score",
"t": "How the score works (all the rules)",
"k": "score rules clock-in 7:55 8:10 hours 7.70 8.15 location evaluation absence complaints touch-ups marks bonus classification",
"b": [
"Every rule with its tables, the best way to get full points, how days add up, how marked days count, the bonus with a $25.00/h example, and the classification."
],
"guide": true
},
{
"id": "m-eval",
"t": "Manager evaluation: change it any day until Finalize",
"k": "evaluation 25 18 default change any day finalize comment reminder",
"b": [
"The evaluation is from 0 to 25 (25 is the most). It is 18 unless you change it.",
"You can type or change it any day of the month, in the Weekly or Monthly table or in Details, as many times as you like. It only locks when you tap Finalize for that month (once a month).",
"Consider workmanship, productivity, professionalism, teamwork, and cleanliness and supplies. An optional comment in Details is shown to the painter.",
"In the last week of the month (and the first 3 days of the next) a reminder lists painters still on 18, on Performance and in the bell."
]
},
{
"id": "m-details",
"t": "Details: days, marks, adjustments, incidents",
"k": "details day mark adjust credit full half zero reason incident complaint touch-up absence excused codes",
"b": [
"Tap Details on a painter to see the month day by day: first clock-in, paid hours, the credit for clock-in, hours and location, the day score and the day’s bonus.",
"Mark a day (No show, Absent, Unpaid, Paid or Approved leave), or Adjust its clock-in, hours or location to Full, Half or Zero with a reason (for example approved extra hours). Neither changes pay.",
"Record an incident: Customer complaint, Touch-up or Absent without notice, with the date, project and what happened. Tick Excused / legally protected so it does not count.",
"Absence and complaints start at full points and change on their own from incidents and No show marks. You can also choose the code yourself (Auto goes back to the records)."
]
},
{
"id": "m-finalize",
"t": "Finalize and reopen a month",
"k": "finalize lock month reopen reason history",
"b": [
"Finalize locks a painter’s month with its score and bonus; nothing in that month can then be changed. Do it once a month, after the evaluation is set.",
"Reopen month (in Details) needs a reason, which is kept in the history. Yearly shows “Not all finalized” for painters with open past months."
]
},
{
"id": "m-bonus",
"t": "Bonus: how it is worked out",
"k": "bonus 0.65 hours per week rate daily performance change setting",
"b": [
"Every workday earns (bonus hours ÷ 5) × that day’s performance × the painter’s hourly rate. With 0.65 bonus hours, a full week at 100% = 0.65 hours of pay, about 2.6 hours a month. Days marked No show, Absent or Unpaid earn nothing.",
"Bonus hours per full week at 100% (tap Change): type the hours for all painters and the date the change starts, then tap Save for all painters. Days before that date keep the hours they had. The list shows each change; an upcoming one is marked and can be removed.", "One painter can have their own hours: open Details on the painter, go to Bonus hours, type the hours and the start date and tap Save own hours. Back to company hours puts them on the company hours again from the date you choose. A painter with their own hours shows an “Own” tag in the bonus column.", "Bonuses already requested never change, whatever date you choose.",
"Each painter is paid at their own rate on that day, so a raise counts from its start date."
]
},
{
"id": "m-bonusreq",
"t": "Bonus requests",
"k": "bonus request approve deny amount every 3 months note",
"b": [
"Painters can request their built-up bonus once every 3 months. Requests appear under Bonus Requests (tabs Requested, Approved, Denied, All), with a red count on Performance and in the bell.",
"Each request shows the work days it covers, the amount and the painter’s note. Change the amount if needed and Approve, or Deny with a note. The painter sees the answer and your note."
]
}
],
"page": "performance"
},
{
"sec": "Employees",
"items": [
{
"id": "m-emp",
"t": "Employees page: tabs, months worked, raises",
"k": "employee tabs months working tenure raise upcoming",
"b": [
"The Employees page has two tabs: Employees (people, wages, PINs, status) and Employee Records (hiring details and My Info changes to approve).",
"Each person shows how long they have worked here, from the job start date (or the first shift if no start date is set).",
"Give a raise: tap it on the person, type the new hourly rate and the day it starts. Days before keep the old rate in pay, reports and bonuses; an upcoming raise shows on the list until it starts. Rate history lists every rate; Remove undoes a change."
]
},
{
"id": "m-people",
"t": "Add, edit, PIN and status",
"k": "add employee edit wage title email pin status active vacation terminated rename name",
"b": [
"Search, filter by Active / On vacation / Terminated, and tap a person to edit their name, title, wage, email, status or PIN. Only you can change a name: it is also the name they sign in with.",
"+ Add employee: full name, wage and a 4-digit PIN. Changing a PIN signs them out everywhere. A “Forgot PIN” request from a painter shows up for you to set a new one.",
"Terminated: they can no longer sign in, but all shifts, hours, pay and records stay. They move to the Terminated tab in Performance and disappear from weekly lists they did not work in."
]
},
{
"id": "m-records",
"t": "Employee Records and My Info changes",
"k": "records ssn licence photo replace remove start date termination my info change approve",
"b": [
"Open the Employee Records tab and tap a person to see and edit their details: start date, contact, emergency contact, SSN and licence photo.",
"SSN: tap Change SSN (or Add SSN) to type a new one; leave it closed to keep what is on file. Reveal shows the full number (it is stored encrypted).",
"Licence photo: View, Replace photo or Remove photo (removed when you tap Save). If Save cannot go ahead, the reason pops up and the form jumps to the field.",
"Painters fill in their own My Info once. After that, any change they ask for waits in the list for you to Approve or Reject."
]
}
],
"page": "employees"
},
{
"sec": "Resources, Vehicles, Projects",
"items": [
{
"id": "m-res",
"t": "Job Resources (documents and categories)",
"k": "resources handbook sop pdf upload replace delete documents category",
"b": [
"Under Add a document: type a name, pick a category or type a new one, choose the file (PDF, picture, Word or Excel) and tap + Add document.",
"Documents are grouped by category. Open, Rename (name and category), Replace or Delete each one. Painters see them under Job Resources, grouped the same way."
],
"page": "resources"
},
{
"id": "m-veh",
"t": "Company vehicles and maintenance",
"k": "vehicles truck van vin plate driver assign maintenance registration inspection expire accident photo",
"b": [
"+ Add vehicle: year, make, model, plate, VIN, the assigned driver and the odometer at purchase. Edit changes them; Remove takes the vehicle out of use.",
"Registration: the current registration date and the date it expires. Inspection: the month and year of the current inspection and of its expiration.",
"1 month before a date expires, a notice shows on Vehicles, on the vehicle card and in the bell. It turns red once the date has passed. Update the dates after you renew to clear it.",
"+ Maintenance records the date, what was done, mileage, cost and notes. + Accident note records what happened with up to 10 photos or files; only you see accident notes and costs."
],
"page": "vehicles"
},
{
"id": "m-proj",
"t": "Assigned projects calendar",
"k": "projects calendar address crew assign start finish job work order link file painter days",
"b": [
"+ New project: name, address, start and finish days, notes, the work order (a link and/or up to 10 files), and tick the employees assigned.",
"To add help for part of a job, open the project, tick the extra painters and set their From and To days. Leave the dates empty for someone on the whole project.",
"The calendar shows each project on the days it runs; tap it to edit or delete. Each painter sees only their projects, on their own days."
],
"page": "projects"
}
]
}
];
