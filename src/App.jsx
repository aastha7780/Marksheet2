import React, { useState, useEffect } from 'react';

const App = () => {
  const [studentInfo, setStudentInfo] = useState({
    name: 'RAJ KUMAR',
    fatherName: 'MR. SURESH KUMAR',
    motherName: 'MRS. MEENA DEVI',
    rollNo: '240501',
    dob: '12/05/2010',
    class: 'XI & XII',
    section: '2025-2026',
    attendance: '185/210',
    photoUrl: 'https://images.unsplash.com/photo-1597393312648-3b1c09559e31?w=100&h=120&fit=crop'
  });


  const [subjects, setSubjects] = useState([
    { name: 'General Hindi', max: 100, t1: { theory: 0, prac: 0 }, t2: { theory: 0, prac: 0 } },
    { name: 'English', max: 100, t1: { theory: 0, prac: 0 }, t2: { theory: 0, prac: 0 } },
    { name: 'Physics', max: 100, t1: { theory: 0, prac: 0 }, t2: { theory: 0, prac: 0 } },
    { name: 'Chemistry', max: 100, t1: { theory: 0, prac: 0 }, t2: { theory: 0, prac: 0 } },
    { name: 'Biology/Math', max: 100, t1: { theory: 0, prac: 0 }, t2: { theory: 0, prac: 0 } },
    { name: 'S&P Education', max: 100, t1: { theory: 0, prac: 0 }, t2: { theory: 0, prac: 0 } },
  ]);

  const handleInfoChange = (e) => {
    const { name, value } = e.target;
    setStudentInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setStudentInfo(prev => ({ ...prev, photoUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMarkChange = (index, term, type, value) => {
    const newSubjects = [...subjects];
    newSubjects[index][term][type] = parseInt(value) || 0;
    setSubjects(newSubjects);
  };


  const calculateTotal = (termData) => {
    return termData.theory + termData.prac;
  };

  const calculateGrandTotal = (subject) => {
    return calculateTotal(subject.t1) + calculateTotal(subject.t2);
  };

  const totals = subjects.reduce((acc, sub) => {
    const t1 = calculateTotal(sub.t1);
    const t2 = calculateTotal(sub.t2);
    acc.t1 += t1;
    acc.t2 += t2;
    acc.grand += (t1 + t2);
    acc.max += (sub.max * 2);
    return acc;
  }, { t1: 0, t2: 0, grand: 0, max: 0 });

  const percentage = ((totals.grand / totals.max) * 100).toFixed(2);

  return (
    <div className="container">
      {/* Input Panel for Dynamism */}
      <div className="input-panel">
        <h2 style={{ marginBottom: '20px', color: '#9b1b30' }}>Student Marksheet Editor</h2>
        <div className="input-grid">
          <div className="input-group">
            <label>Student Name</label>
            <input name="name" value={studentInfo.name} onChange={handleInfoChange} />
          </div>
          <div className="input-group">
            <label>Father's Name</label>
            <input name="fatherName" value={studentInfo.fatherName} onChange={handleInfoChange} />
          </div>
          <div className="input-group">
            <label>Mother's Name</label>
            <input name="motherName" value={studentInfo.motherName} onChange={handleInfoChange} />
          </div>
          <div className="input-group">
            <label>Roll No.</label>
            <input name="rollNo" value={studentInfo.rollNo} onChange={handleInfoChange} />
          </div>
          <div className="input-group">
            <label>D.O.B.</label>
            <input name="dob" value={studentInfo.dob} onChange={handleInfoChange} />
          </div>
          <div className="input-group">
            <label>Class</label>
            <input name="class" value={studentInfo.class} onChange={handleInfoChange} />
          </div>
          <div className="input-group">
            <label>Section</label>
            <input name="section" value={studentInfo.section} onChange={handleInfoChange} />
          </div>
          <div className="input-group">
            <label>Attendance</label>
            <input name="attendance" value={studentInfo.attendance} onChange={handleInfoChange} />
          </div>
          <div className="input-group">
            <label>Upload Photo</label>
            <input type="file" accept="image/*" onChange={handleFileChange} style={{ border: 'none', padding: '5px 0' }} />
          </div>
        </div>



        <table className="marks-table-input">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Term 1 (Th/Pr)</th>
              <th>Term 2 (Th/Pr)</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((sub, idx) => (
              <tr key={idx}>
                <td>{sub.name}</td>
                <td>
                  <input type="number" value={sub.t1.theory} onChange={(e) => handleMarkChange(idx, 't1', 'theory', e.target.value)} style={{ width: '60px', marginRight: '5px' }} />
                  <input type="number" value={sub.t1.prac} onChange={(e) => handleMarkChange(idx, 't1', 'prac', e.target.value)} style={{ width: '60px' }} />
                </td>
                <td>
                  <input type="number" value={sub.t2.theory} onChange={(e) => handleMarkChange(idx, 't2', 'theory', e.target.value)} style={{ width: '60px', marginRight: '5px' }} />
                  <input type="number" value={sub.t2.prac} onChange={(e) => handleMarkChange(idx, 't2', 'prac', e.target.value)} style={{ width: '60px' }} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Actual Marksheet Rendering */}
      <div className="marksheet-wrapper" id="marksheet">
        <div className="watermark">BIMLA</div>
        <header className="school-header">

          <div className="logo-container" style={{ height: '220px' }}>
            <svg className="arched-text" viewBox="0 0 500 280">
              {/* Darker Ribbon Tails */}
              <path d="M 60,180 L 20,260 L 100,230 Z" fill="#4a148c" />
              <path d="M 440,180 L 480,260 L 400,230 Z" fill="#4a148c" />

              <path id="curve" d="M 60,200 A 190,160 0 0,1 440,200" fill="none" stroke="#ef5350" strokeWidth="60" />
              <text width="500" style={{ fill: '#ffd700', fontWeight: '900', fontSize: '24px', textTransform: 'uppercase' }} dominantBaseline="middle">
                <textPath xlinkHref="#curve" startOffset="50%" textAnchor="middle">
                  BIMLA INTERNATIONAL PUBLIC SCHOOL
                </textPath>
              </text>
            </svg>
            <div className="logo-main" style={{ marginTop: '50px', width: '130px', height: '130px' }}>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAPsgZP6Y5I4dhfcG9M-X2PLDFjlBFNcHO_A&s" alt="School Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
          </div>

          <div className="affiliated-tag" style={{ backgroundColor: '#2e7d32', border: '2px solid #ffd700', borderRadius: '4px', padding: '2px 15px', color: 'white', fontWeight: '800', fontSize: '0.85rem', display: 'inline-block', marginBottom: '10px' }}>AFFILIATED TO U.P. BOARD</div>

          <div className="header-lower-section">
            <div className="address-details" style={{ fontSize: '0.85rem', fontWeight: '800', color: '#333' }}>
              MAKHOOMPUR KAITHI, NEAR CHANDRAWAL<br />
              BIJNAUR, LUCKNOW<br />
              Mob. : 9335851877
            </div>

            <div className="header-bottom-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', padding: '0' }}>
              <div className="class-session-box" style={{ backgroundColor: '#00acc1', color: 'white', padding: '8px 15px', borderRadius: '2px', textAlign: 'left', minWidth: '150px', fontSize: '0.85rem', fontWeight: '700' }}>
                <div>Class - {studentInfo.class}</div>
                <div>Session - 2025-2026</div>
              </div>
              <h1 className="progress-report-title" style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.8rem', color: '#ff7043', fontStyle: 'italic', margin: 0 }}>Progress Report</h1>
              <div className="photo-box" style={{ width: '90px', height: '110px', border: '1px solid #ccc', backgroundColor: 'white', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <img src={studentInfo.photoUrl} alt="Student Photo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </header>

        <section className="student-details" style={{ marginTop: '20px', padding: '0 20px' }}>
          <div className="details-left">
            <div className="detail-item"><span className="label">Name :</span> <span style={{ borderBottom: '1px dotted #000', flex: 1 }}>{studentInfo.name}</span></div>
            <div className="detail-item"><span className="label">Father's Name :</span> <span style={{ borderBottom: '1px dotted #000', flex: 1 }}>{studentInfo.fatherName}</span></div>
            <div className="detail-item"><span className="label">Mother's Name :</span> <span style={{ borderBottom: '1px dotted #000', flex: 1 }}>{studentInfo.motherName}</span></div>
          </div>
          <div className="details-right">
            <div className="detail-item"><span className="label">Roll No. :</span> <span style={{ borderBottom: '1px dotted #000', flex: 1 }}>{studentInfo.rollNo}</span></div>
            <div className="detail-item"><span className="label">D.O.B. :</span> <span style={{ borderBottom: '1px dotted #000', flex: 1 }}>{studentInfo.dob}</span></div>
            <div className="detail-item"><span className="label">Class :</span> <span style={{ borderBottom: '1px dotted #000', flex: 1 }}>{studentInfo.class}</span></div>
          </div>
        </section>


        <table className="marks-table">
          <thead>
            {/* Top Red Line */}
            <tr style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}>
              <th></th>
              <th colSpan="5" className="term-header">Term I</th>
              <th colSpan="5" className="term-header">Term II</th>
              <th></th>
            </tr>
            {/* Subject and Sub-headers (Yellow) */}
            <tr style={{ backgroundColor: 'var(--secondary-color)', color: 'black' }}>
              <th rowSpan="2" className="subject-col">Subject</th>
              <th rowSpan="2">Max Marks</th>
              <th colSpan="2">Obtained Marks</th>
              <th rowSpan="2">Total</th>
              <th rowSpan="2">Result</th>
              <th rowSpan="2">Max Marks</th>
              <th colSpan="2">Obtained Marks</th>
              <th rowSpan="2">Total</th>
              <th rowSpan="2">Result</th>
              <th rowSpan="2">Grand Total</th>
            </tr>
            <tr style={{ backgroundColor: 'var(--secondary-color)', color: 'black' }}>
              <th>Theory</th>
              <th>Prac.</th>
              <th>Theory</th>
              <th>Prac.</th>
            </tr>
          </thead>

          <tbody>
            {subjects.map((sub, idx) => {
              const t1Total = calculateTotal(sub.t1);
              const t2Total = calculateTotal(sub.t2);
              return (
                <tr key={idx}>
                  <td className="subject-col">{sub.name}</td>
                  <td>{sub.max}</td>
                  <td>{sub.t1.theory}</td>
                  <td>{sub.t1.prac || ''}</td>
                  <td>{t1Total}</td>
                  <td>{t1Total >= 33 ? 'P' : 'F'}</td>
                  <td>{sub.max}</td>
                  <td>{sub.t2.theory}</td>
                  <td>{sub.t2.prac || ''}</td>
                  <td>{t2Total}</td>
                  <td>{t2Total >= 33 ? 'P' : 'F'}</td>
                  <td>{t1Total + t2Total}</td>
                </tr>
              );
            })}
            <tr>
              <td className="subject-col">Total</td>
              <td>{subjects.length * 100}</td>
              <td colSpan="2"></td>
              <td>{totals.t1}</td>
              <td></td>
              <td>{subjects.length * 100}</td>
              <td colSpan="2"></td>
              <td>{totals.t2}</td>
              <td></td>
              <td>{totals.grand}</td>
            </tr>
            <tr>
              <td className="subject-col">Percentage</td>
              <td colSpan="11" style={{ textAlign: 'left', paddingLeft: '20px' }}>{percentage}%</td>
            </tr>
            <tr>
              <td className="subject-col">Attendance</td>
              <td colSpan="11" style={{ textAlign: 'left', paddingLeft: '20px' }}>{studentInfo.attendance}</td>
            </tr>
          </tbody>
        </table>

        <footer className="marksheet-footer">
          <div className="footer-column">
            <div>Date : {new Date().toLocaleDateString()}</div>
            <div>Class Teacher Sign : ________________</div>
            <div>Principal Sign : ________________</div>
            <div>Parent's Sign : ________________</div>
          </div>
          <div className="footer-column" style={{ textAlign: 'right' }}>
            <div style={{ marginTop: 'auto' }}>
              <div>Date : ____________</div>
              <div>Class Teacher Sign : ________________</div>
              <div>Principal Sign : ________________</div>
              <div>Parent's Sign : ________________</div>
            </div>
          </div>
        </footer>
      </div>

      <button className="print-btn" onClick={() => window.print()}>Print Marksheet</button>
    </div>
  );
};

export default App;
