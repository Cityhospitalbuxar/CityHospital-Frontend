"use client";

const HOSPITAL_ADDRESS = "Near Hindustan Machinery, Golumber, Buxar, Bihar - 802101";
const HOSPITAL_PHONE = "+91 89570 52687";
const SPECIALTIES = ["General Medicine", "Women's Health", "ICU / Critical Care", "Heart Care", "Gastroenterology", "Diabetes Care", "Urology & Kidney Care", "Normal Delivery"];

function displayDate(value) {
  if (!value) return new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}
function ageFromDob(value) {
  if (!value) return "";
  const dob = new Date(value);
  if (Number.isNaN(dob.getTime())) return "";
  const now = new Date();
  let age = now.getFullYear() - dob.getFullYear();
  if (now.getMonth() < dob.getMonth() || (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate())) age--;
  return age >= 0 ? `${age} yrs` : "";
}
function PrintStyles() {
  return <style jsx global>{`
    @page { size: A4; margin: 0; }
    @media screen { .city-print-sheet { display:none !important; } }
    @media print {
      html, body { width:210mm !important; height:297mm !important; min-height:297mm !important; max-height:297mm !important; margin:0 !important; padding:0 !important; overflow:hidden !important; background:#fff !important; }
      body { display:block !important; position:relative !important; }
      body * { visibility:hidden !important; }
      .city-print-sheet, .city-print-sheet * { visibility:visible !important; }
      .city-print-sheet { display:block !important; position:absolute !important; left:0 !important; top:0 !important; width:210mm !important; height:297mm !important; min-height:0 !important; max-height:297mm !important; overflow:hidden !important; margin:0 !important; padding:6mm 7mm 7mm !important; box-sizing:border-box !important; background:#fff !important; color:#123b50 !important; font-family:Arial, sans-serif !important; page-break-after:avoid !important; break-after:avoid-page !important; -webkit-print-color-adjust:exact !important; print-color-adjust:exact !important; }
      .city-print-sheet .print-header { break-inside:avoid; }
      .city-print-sheet .print-footer { position:absolute !important; left:7mm !important; right:7mm !important; bottom:5mm !important; margin:0 !important; }
      .city-print-sheet .print-content { position:relative; z-index:1; max-height:none !important; overflow:visible !important; zoom:.94; width:106.4%; }
      .city-print-sheet .print-watermark { position:absolute; width:64mm; height:64mm; object-fit:contain; opacity:.055; left:50%; top:54%; transform:translate(-50%,-50%); z-index:0; }
      .city-print-sheet .print-content { position:relative; z-index:1; }
    }
    .city-print-sheet { color:#123b50; font-family:Arial,sans-serif; }
    .city-print-sheet .brand-title { font-size:27pt; line-height:1; font-weight:800; letter-spacing:.4px; }
    .city-print-sheet .section-label { display:inline-block; background:#e7f3fa; color:#124c79; border-radius:5px; padding:2mm 3mm; font-weight:700; }
    .city-print-sheet .field-line { display:inline-block; border-bottom:1px dotted #263b4a; min-width:35mm; height:5mm; }
    .city-print-sheet .specialty-row { display:flex; flex-wrap:wrap; justify-content:center; gap:2mm 4mm; font-size:7pt; font-weight:700; color:#124c79; }
  `}</style>;
}

function Header({ doctorLabel }) {
  return <div className="print-header">
    <div style={{ display:"flex", alignItems:"center", gap:"5mm", borderBottom:"1.2mm solid #16587b", paddingBottom:"3mm" }}>
      <img src="/logo.png" alt="City Hospital" style={{ width:"24mm", height:"24mm", objectFit:"contain" }} />
      <div style={{ borderLeft:".5mm solid #16587b", paddingLeft:"4mm", flex:1 }}>
        <div className="brand-title"><span style={{color:"#16587b"}}>CITY</span> <span style={{color:"#a9002d"}}>HOSPITAL</span></div>
        <div style={{fontSize:"9pt", letterSpacing:"3px", marginTop:"2mm"}}>M U L T I  S P E C I A L I T Y  H O S P I T A L</div>
      </div>
      <div style={{color:"#16587b",fontWeight:800,fontSize:"10pt",textAlign:"center",minWidth:"30mm"}}><span style={{color:"#a9002d",fontSize:"18pt"}}>24/7</span><br/>Emergency Care</div>
    </div>
    <div style={{display:"flex",justifyContent:"space-between",gap:"4mm",background:"#e8f4fb",padding:"2.5mm 4mm",fontSize:"8.5pt",fontWeight:700,marginTop:"2mm"}}>
      <span>{HOSPITAL_ADDRESS}</span><span>{HOSPITAL_PHONE}</span>
    </div>
    {doctorLabel ? <div style={{fontSize:"8pt",color:"#526b78",textAlign:"right",marginTop:"1mm"}}>{doctorLabel}</div> : null}
  </div>;
}
function DoctorsStrip({ doctor }) {
  const name = doctor?.name || doctor?.fullName || "Consulting Doctor";
  const qualification = doctor?.qualification || doctor?.degree || doctor?.specialization || doctor?.department || "Consultant";
  return <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:".5mm solid #84b3ce",padding:"3mm 8mm",marginBottom:"4mm"}}>
    <div><strong style={{fontSize:"13pt",color:"#16587b"}}>{name}</strong><div style={{fontSize:"8.5pt",marginTop:"1mm"}}>{qualification}</div></div>
    <div style={{fontSize:"23pt",color:"#16587b",padding:"0 8mm"}}>⚕</div>
    <div style={{textAlign:"right",fontSize:"8pt",fontWeight:700}}>CITY HOSPITAL<br/><span style={{fontWeight:400}}>Multi Speciality Care</span></div>
  </div>;
}
function PatientInfo({ patient, appointment }) {
  const age = ageFromDob(patient?.dateOfBirth);
  return <div style={{display:"grid",gridTemplateColumns:"1.5fr 1fr",gap:"2mm 8mm",background:"#f0f7fb",border:".3mm solid #c8e0ef",borderRadius:"4mm",padding:"4mm 5mm",marginBottom:"4mm",fontSize:"9pt"}}>
    <div><b>Patient Name:</b> {patient?.name || "—"}</div><div><b>Date:</b> {displayDate(appointment?.appointmentDate || appointment?.createdAt)}</div>
    <div><b>Address:</b> {patient?.address || "—"}</div><div><b>Age / Sex:</b> {[age,patient?.gender].filter(Boolean).join(" / ") || "—"}</div>
    <div><b>Mobile:</b> {patient?.phone || "—"}</div><div><b>OPD No:</b> {appointment?.appointmentId || "—"}</div>
  </div>;
}
function Footer() {
  return <div className="print-footer" style={{borderTop:"1mm solid #16587b",borderBottom:"2mm solid #16587b",padding:"3mm 1mm 2mm",background:"#f5fafe"}}>
    <div style={{textAlign:"center",fontWeight:800,color:"#a9002d",fontSize:"8pt",marginBottom:"2mm"}}>24/7 EMERGENCY SERVICE</div>
    <div className="specialty-row">{SPECIALTIES.map((item)=><span key={item}>✦ {item}</span>)}</div>
    <div style={{textAlign:"center",fontSize:"7pt",fontWeight:700,color:"#16587b",marginTop:"2mm"}}>ADMISSION · MULTI SPECIALITY HOSPITAL · BUXAR</div>
  </div>;
}

export function OPDRegistrationPrint({ appointment }) {
  if (!appointment) return null;
  const patient = appointment.patientId && typeof appointment.patientId === "object" ? appointment.patientId : appointment.patient || {};
  const doctor = appointment.doctorId && typeof appointment.doctorId === "object" ? appointment.doctorId : appointment.doctor || {};
  return <>
    <PrintStyles />
    <article className="city-print-sheet">
      <div className="print-content">
        <Header />
        <DoctorsStrip doctor={doctor}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"2mm 0 4mm"}}><h2 style={{fontSize:"15pt",color:"#16587b",margin:0}}>OPD REGISTRATION SLIP</h2><span style={{background:"#16587b",color:"white",padding:"2mm 4mm",borderRadius:"2mm",fontSize:"9pt",fontWeight:700}}>TOKEN: {appointment.tokenNumber || appointment.appointmentId || "—"}</span></div>
        <PatientInfo patient={patient} appointment={appointment}/>
        <div style={{border:".4mm solid #c8d8e2",borderRadius:"3mm",padding:"5mm",fontSize:"10pt",lineHeight:2}}>
          <div><b>Department / Specialty:</b> {doctor.specialization || doctor.department || "—"}</div>
          <div><b>Consulting Doctor:</b> {doctor.name || "—"}</div>
          <div><b>Appointment Date:</b> {displayDate(appointment.appointmentDate)}</div>
          <div><b>Appointment Time:</b> {appointment.appointmentTime || "—"}</div>
          <div><b>Reason for Visit:</b> {appointment.reason || "—"}</div>
          <div><b>OPD Fee Status:</b> {appointment.feePayment?.status || "NOT PAID"}</div>
        </div>
        <div style={{marginTop:"8mm",padding:"4mm",background:"#f5fafe",borderLeft:"1mm solid #16587b",fontSize:"9pt"}}>Please keep this slip and show it at the OPD reception / doctor's room.</div>
      </div>
      <Footer />
    </article>
  </>;
}

export function FinalPrescriptionPrint({ consultation }) {
  if (!consultation || consultation.status !== "FINALIZED") return null;
  const patient = consultation.patientId && typeof consultation.patientId === "object" ? consultation.patientId : {};
  const doctor = consultation.doctorId && typeof consultation.doctorId === "object" ? consultation.doctorId : {};
  const appointment = consultation.appointmentId && typeof consultation.appointmentId === "object" ? consultation.appointmentId : {};
  const vitals = consultation.vitals || {};
  const form = {
    symptomsText: (consultation.symptoms || []).join("\n"),
    temperature: vitals.temperature ?? "",
    bloodPressure: vitals.bloodPressure || "",
    pulse: vitals.pulse ?? "",
    spo2: vitals.spo2 ?? "",
    weight: vitals.weight ?? "",
    examination: consultation.examination || "",
    diagnosisText: (consultation.diagnosis || []).join("\n"),
    testsText: (consultation.tests || []).join("\n"),
    medicines: consultation.medicines || [],
    advice: consultation.advice || "",
    followUpDate: consultation.followUpDate || "",
  };
  return <DoctorPrescriptionPrint patient={patient} appointment={appointment} doctor={doctor} form={form} />;
}

export function DoctorPrescriptionPrint({ patient = {}, appointment = {}, doctor = {}, form = {} }) {
  const medicines = (form.medicines || []).filter(m => m.medicineName?.trim());
  const diagnoses = String(form.diagnosisText || "").split(/\n|,/).map(s=>s.trim()).filter(Boolean);
  const symptoms = String(form.symptomsText || "").split(/\n|,/).map(s=>s.trim()).filter(Boolean);
  const tests = String(form.testsText || "").split(/\n|,/).map(s=>s.trim()).filter(Boolean);
  const vitals = [
    ["Weight",form.weight ? `${form.weight} kg` : ""], ["Pulse",form.pulse ? `${form.pulse} bpm` : ""],
    ["Temp",form.temperature ? `${form.temperature} °F` : ""], ["B.P.",form.bloodPressure], ["SpO₂",form.spo2 ? `${form.spo2}%` : ""],
  ];
  const clinical = [["CNS",""],["Chest",""],["CVS",""],["P/A",""],["P/S",""],["Pallor",""],["G.C.",""]];
  return <>
    <PrintStyles />
    <article className="city-print-sheet">
      <img className="print-watermark" src="/logo.png" alt="" />
      <div className="print-content">
        <Header />
        <DoctorsStrip doctor={doctor}/>
        <PatientInfo patient={patient} appointment={appointment}/>
        <div style={{display:"grid",gridTemplateColumns:"58mm 1fr",gap:"4mm",minHeight:"112mm"}}>
          <aside style={{border:".4mm solid #b8cbd6",borderRadius:"3mm",padding:"3mm",fontSize:"8.5pt"}}>
            <div className="section-label" style={{marginBottom:"3mm"}}>Vitals</div>
            {vitals.map(([label,value])=><div key={label} style={{display:"flex",justifyContent:"space-between",borderBottom:".25mm dotted #8da5b2",padding:"2mm 0"}}><b>{label}</b><span>{value || "................"}</span></div>)}
            <div className="section-label" style={{margin:"4mm 0 2mm"}}>Clinical Examination</div>
            {clinical.map(([label])=><div key={label} style={{borderBottom:".25mm dotted #8da5b2",padding:"2mm 0"}}><b>{label}:</b> </div>)}
          </aside>
          <section style={{fontSize:"9pt"}}>
            <div className="section-label">C/O (Chief Complaints)</div>
            <div style={{minHeight:"20mm",padding:"3mm 1mm",whiteSpace:"pre-wrap"}}>{symptoms.length ? symptoms.map((s,i)=><div key={i}>• {s}</div>) : ""}</div>
            <div className="section-label">O.E. (On Examination)</div>
            <div style={{minHeight:"12mm",padding:"3mm 1mm",whiteSpace:"pre-wrap"}}>{form.examination || ""}</div>
            <div className="section-label">Diagnosis</div>
            <div style={{minHeight:"18mm",padding:"3mm 1mm"}}>{diagnoses.map((d,i)=><div key={i}>• {d}</div>)}</div>
          </section>
        </div>
        <div style={{marginTop:"3mm",borderTop:".6mm solid #16587b",paddingTop:"3mm"}}>
          <div className="section-label" style={{background:"#16587b",color:"white",fontSize:"11pt"}}>℞ ADVICE / PRESCRIPTION</div>
          {medicines.length ? <table style={{width:"100%",borderCollapse:"collapse",fontSize:"8pt",marginTop:"3mm"}}><thead><tr style={{background:"#e8f4fb"}}>{["Medicine","Strength / Dose","Route","Frequency","Duration","Instructions"].map(x=><th key={x} style={{border:".25mm solid #c6d9e4",padding:"1mm",textAlign:"left"}}>{x}</th>)}</tr></thead><tbody>{medicines.map((m,i)=><tr key={i}>{[m.medicineName,[m.strength,m.dose].filter(Boolean).join(" / "),m.route,m.frequency,m.duration,[m.timing,m.instructions].filter(Boolean).join("; ")].map((x,j)=><td key={j} style={{border:".25mm solid #c6d9e4",padding:"1mm",verticalAlign:"top"}}>{x || "—"}</td>)}</tr>)}</tbody></table> : <div style={{minHeight:"15mm"}}/>}
          <div style={{fontSize:"8.5pt",marginTop:"3mm",whiteSpace:"pre-wrap"}}><b>Advice:</b> {form.advice || ""}</div>
          <div style={{fontSize:"8.5pt",marginTop:"2mm"}}><b>Investigations:</b> {tests.join(", ") || "—"}</div>
          <div style={{fontSize:"8.5pt",marginTop:"2mm"}}><b>Follow-up:</b> {form.followUpDate ? displayDate(form.followUpDate) : "As advised"}</div>
        </div>
        <div style={{display:"flex",justifyContent:"flex-end",marginTop:"4mm",fontSize:"8pt"}}><div style={{textAlign:"center",minWidth:"48mm",borderTop:".3mm solid #526b78",paddingTop:"2mm"}}>Doctor's Signature</div></div>
      </div>
      <Footer />
    </article>
  </>;
}
