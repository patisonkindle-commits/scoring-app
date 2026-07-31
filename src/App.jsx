import React, { useState, useEffect } from 'react';

// Icons using inline SVGs for compatibility
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
  </svg>
);

const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

// คุณสามารถแก้ไขเกณฑ์การให้คะแนนและคะแนนเต็มได้ที่นี่
const CRITERIA = [
  { 
    id: 'c1', label: '1. รูปแบบการนำเสนอ', max: 10, description: 'พิจารณา: โปสเตอร์ ชิ้นงาน สื่อ การจัดแสดง ความชัดเจนและการจัดลำดับข้อมูล',
    rubrics: [
      { level: 'ดีเยี่ยม', range: '9-10', desc: 'จัดแสดงเป็นระบบ ชัดเจน สวยงาม ข้อมูลครบ อ่านเข้าใจง่าย และสื่อสัมพันธ์กันดี', color: 'bg-green-50 text-green-700 border-green-200' },
      { level: 'ดี', range: '7-8', desc: 'จัดแสดงเป็นระบบและชัดเจนโดยรวม ครบถ้วน มีข้อบกพร่องเล็กน้อย', color: 'bg-teal-50 text-teal-700 border-teal-200' },
      { level: 'ปานกลาง', range: '5-6', desc: 'สื่อสารสาระหลักได้ แต่การจัดลำดับหรือความเชื่อมโยงยังไม่สมบูรณ์', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
      { level: 'พอใช้', range: '3-4', desc: 'การจัดแสดงค่อนข้างสับสน ขาดข้อมูลสำคัญหลายส่วน', color: 'bg-orange-50 text-orange-700 border-orange-200' },
      { level: 'ปรับปรุงเร่งด่วน', range: '0-2', desc: 'การจัดแสดงไม่เป็นระบบ ข้อมูลไม่เพียงพอ หรือสื่อสารสาระสำคัญไม่ได้', color: 'bg-red-50 text-red-700 border-red-200' }
    ]
  },
  { 
    id: 'c2', label: '2. ความคิดริเริ่มสร้างสรรค์', max: 20, description: 'พิจารณา: ความใหม่ วิธีแก้ปัญหา การประยุกต์สิ่งเดิม การพัฒนาต่อยอด และคุณค่าเพิ่ม',
    rubrics: [
      { level: 'ดีเยี่ยม', range: '17-20', desc: 'แนวคิดหรือวิธีแก้ปัญหาโดดเด่น มีความคิดริเริ่มชัดเจน และมีเหตุผลรองรับ', color: 'bg-green-50 text-green-700 border-green-200' },
      { level: 'ดี', range: '13-16', desc: 'มีความสร้างสรรค์และการประยุกต์ที่ดี แตกต่างจากแนวทางทั่วไป', color: 'bg-teal-50 text-teal-700 border-teal-200' },
      { level: 'ปานกลาง', range: '9-12', desc: 'มีการปรับปรุงหรือประยุกต์จากแนวคิดเดิม แต่ความใหม่ยังไม่เด่น', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
      { level: 'พอใช้', range: '5-8', desc: 'ส่วนใหญ่เป็นแนวทางที่มีอยู่แล้ว ต่อยอดเพียงเล็กน้อย', color: 'bg-orange-50 text-orange-700 border-orange-200' },
      { level: 'ปรับปรุงเร่งด่วน', range: '0-4', desc: 'ไม่แสดงความคิดริเริ่มหรือการพัฒนาอย่างชัดเจน', color: 'bg-red-50 text-red-700 border-red-200' }
    ]
  },
  { 
    id: 'c3', label: '3. การบูรณาการ STEM และกล่องสมองกล', max: 20, description: 'พิจารณา: การเชื่อมโยง STEM กระบวนการออกแบบ การทดลอง/ทดสอบ/ปรับปรุง และบทบาทของ Microcontroller',
    rubrics: [
      { level: 'ดีเยี่ยม', range: '17-20', desc: 'บูรณาการ STEM เชื่อมโยงชัด ใช้ Microcontroller สำคัญต่อการแก้ปัญหา และมีการทดสอบปรับปรุง', color: 'bg-green-50 text-green-700 border-green-200' },
      { level: 'ดี', range: '13-16', desc: 'บูรณาการ STEM และ Microcontroller ได้ดี เชื่อมโยงกับปัญหาและการออกแบบชัดเจน', color: 'bg-teal-50 text-teal-700 border-teal-200' },
      { level: 'ปานกลาง', range: '9-12', desc: 'มีการใช้ STEM และ Microcontroller จริง แต่การเชื่อมโยงบางส่วนยังไม่ชัด', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
      { level: 'พอใช้', range: '5-8', desc: 'ใช้เทคโนโลยีหรือ Microcontroller แต่การบูรณาการ STEM ยังจำกัด', color: 'bg-orange-50 text-orange-700 border-orange-200' },
      { level: 'ปรับปรุงเร่งด่วน', range: '0-4', desc: 'ไม่แสดงการบูรณาการ STEM อย่างมีความหมาย หรืออธิบายบทบาท Microcontroller ไม่ได้', color: 'bg-red-50 text-red-700 border-red-200' }
    ]
  },
  { 
    id: 'c4', label: '4. รูปแบบการเขียนรายงาน', max: 10, description: 'พิจารณา: ความครบถ้วนตามรูปแบบ ความเป็นระบบ ความสอดคล้อง และการอ้างอิง',
    rubrics: [
      { level: 'ดีเยี่ยม', range: '9-10', desc: 'รายงานครบถ้วนตามรูปแบบ เนื้อหาเป็นระบบ ทุกส่วนสอดคล้องกัน และอ้างอิงเหมาะสม', color: 'bg-green-50 text-green-700 border-green-200' },
      { level: 'ดี', range: '7-8', desc: 'รายงานครบถ้วนและเป็นระบบโดยรวม มีข้อผิดพลาดเล็กน้อย', color: 'bg-teal-50 text-teal-700 border-teal-200' },
      { level: 'ปานกลาง', range: '5-6', desc: 'มีองค์ประกอบหลักครบ แต่บางส่วนยังไม่ชัดหรือเชื่อมโยงไม่สมบูรณ์', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
      { level: 'พอใช้', range: '3-4', desc: 'ขาดองค์ประกอบสำคัญหลายส่วน หรือเนื้อหาไม่สอดคล้องกัน', color: 'bg-orange-50 text-orange-700 border-orange-200' },
      { level: 'ปรับปรุงเร่งด่วน', range: '0-2', desc: 'ผิดรูปแบบอย่างมาก ขาดสาระสำคัญ หรือใช้เป็นหลักฐานไม่ได้เพียงพอ', color: 'bg-red-50 text-red-700 border-red-200' }
    ]
  },
  { 
    id: 'c5', label: '5. ประโยชน์ของโครงงาน', max: 10, description: 'พิจารณา: การตอบโจทย์ปัญหา ผู้ใช้จริง ความเป็นไปได้ในการใช้งาน และศักยภาพต่อยอด',
    rubrics: [
      { level: 'ดีเยี่ยม', range: '9-10', desc: 'ตอบโจทย์ปัญหาชัด มีกลุ่มเป้าหมายชัด และนำไปใช้ได้จริงหรือมีศักยภาพสูง', color: 'bg-green-50 text-green-700 border-green-200' },
      { level: 'ดี', range: '7-8', desc: 'มีประโยชน์ชัดเจนและมีความเป็นไปได้ในการใช้งานจริง', color: 'bg-teal-50 text-teal-700 border-teal-200' },
      { level: 'ปานกลาง', range: '5-6', desc: 'มีประโยชน์ในระดับหนึ่ง แต่หลักฐานการใช้งานจริงยังไม่ชัด', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
      { level: 'พอใช้', range: '3-4', desc: 'ประโยชน์ยังอยู่ในระดับแนวคิด หรือจำกัดเฉพาะบางสถานการณ์', color: 'bg-orange-50 text-orange-700 border-orange-200' },
      { level: 'ปรับปรุงเร่งด่วน', range: '0-2', desc: 'ไม่สามารถแสดงประโยชน์หรือความเชื่อมโยงกับปัญหาได้ชัดเจน', color: 'bg-red-50 text-red-700 border-red-200' }
    ]
  },
  { 
    id: 'c6', label: '6. การนำเสนอต่อคณะกรรมการ', max: 20, description: 'พิจารณา: การสื่อสาร ความเข้าใจจริง การตอบคำถาม การมีส่วนร่วม และการบริหารเวลา',
    rubrics: [
      { level: 'ดีเยี่ยม', range: '17-20', desc: 'นำเสนอชัด กระชับ เป็นลำดับ เข้าใจเชิงลึก ตอบคำถามตรงประเด็นด้วยเหตุผลหรือหลักฐาน', color: 'bg-green-50 text-green-700 border-green-200' },
      { level: 'ดี', range: '13-16', desc: 'นำเสนอและตอบคำถามได้ดี เข้าใจโครงงานชัดเจน มีข้อบกพร่องเล็กน้อย', color: 'bg-teal-50 text-teal-700 border-teal-200' },
      { level: 'ปานกลาง', range: '9-12', desc: 'นำเสนอสาระสำคัญได้ ตอบคำถามพื้นฐานได้ แต่เชิงลึกยังไม่ชัด', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
      { level: 'พอใช้', range: '5-8', desc: 'การนำเสนอไม่ต่อเนื่องหรือไม่ชัด ตอบคำถามได้เพียงบางส่วน', color: 'bg-orange-50 text-orange-700 border-orange-200' },
      { level: 'ปรับปรุงเร่งด่วน', range: '0-4', desc: 'ไม่สามารถอธิบายหลักการกระบวนการ หรือผลของโครงงาน และตอบคำถามสำคัญไม่ได้', color: 'bg-red-50 text-red-700 border-red-200' }
    ]
  },
  { 
    id: 'c7', label: '7. ภาพรวมของโครงงาน', max: 10, description: 'พิจารณา: ความสมบูรณ์และความสอดคล้องของปัญหา วัตถุประสงค์ การออกแบบ วิธีดำเนินงาน ผล และข้อสรุป',
    rubrics: [
      { level: 'ดีเยี่ยม', range: '9-10', desc: 'โครงงานสมบูรณ์และสอดคล้องกันทั้งระบบ ทุกองค์ประกอบเชื่อมโยงชัด ผลงานน่าเชื่อถือ', color: 'bg-green-50 text-green-700 border-green-200' },
      { level: 'ดี', range: '7-8', desc: 'โครงงานมีความสมบูรณ์และสอดคล้องโดยรวม มีข้อจำกัดเล็กน้อย', color: 'bg-teal-50 text-teal-700 border-teal-200' },
      { level: 'ปานกลาง', range: '5-6', desc: 'บรรลุสาระหลัก แต่มีช่องว่างระหว่างปัญหา วิธีการ ผล หรือข้อสรุปบางส่วน', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
      { level: 'พอใช้', range: '3-4', desc: 'องค์ประกอบหลายส่วนไม่เชื่อมโยงกัน ผลงานหรือผลลัพธ์ยังไม่สมบูรณ์', color: 'bg-orange-50 text-orange-700 border-orange-200' },
      { level: 'ปรับปรุงเร่งด่วน', range: '0-2', desc: 'ขาดความต่อเนื่องหรือความสอดคล้องอย่างชัดเจน', color: 'bg-red-50 text-red-700 border-red-200' }
    ]
  },
];

const PROJECT_LIST = [
  "Fresh Box: An Ammonia Gas and Colorimetric Bio-Indicator Monitoring Box for Freshness Evaluation of Sliced Squid and Shrimp Using Red Cabbage Indicators.",
  "ระบบเตือนภัยท่อระบายน้ำอุดตันอัจฉริยะ",
  "เรือตรวจสอบคุณภาพน้ำ Water Quality Monitoring and Restoration Vessel",
  "ParkSense AI: ระบบ AI แบบสวมใส่สำหรับตรวจคัดกรองโรคพาร์กินสันระยะเริ่มต้น โดยวิเคราะห์การเคลื่อนไหวของนิ้วมือและอาการสั่น พร้อมให้คำแนะนำด้านการฟื้นฟูเฉพาะบุคคล",
  "ระบบเฝ้าระวังและจัดการภัยคุกคามป่าไม้ด้วยปัญญาประดิษฐ์ (AI forest threat monitoring and management system)",
  "ระบบนับจำนวนเม็ดยาอัจฉริยะด้วยปัญญาประดิษฐ์ : Smart Pill Counting System Using Artificial Intelligence",
  "เครื่องวัดฝุ่นละออง PM2.5 พร้อมระบบแจ้งเตือนผ่านแอปพลิเคชัน LINE",
  "SteriDry Locker: ระบบกำจัดความชื้นและจุลินทรีย์ในรองเท้าแบบบูรณาการ",
  "ระบบปัญญาประดิษฐ์สำหรับการวิเคราะห์ความสมบูรณ์ของเลือดเพื่อนำไปเป็นข้อมูลในการประเมินภาวะทางโลหิตวิทยาและสนับสนุนการวินิจฉัยเบื้องต้น",
  "เครื่องพ่นยาทุเรียนควบคุมแบบไฮบริด",
  "Smart Café Garden 4.0 : ระบบบริหารจัดการสวนคาเฟ่อัจฉริยะด้วยเทคโนโลยี Internet of Things (IoT)",
  "Smart Breath-Based Chronic Kidney Disease Screening Device",
  "การพัฒนาต้นแบบระบบตรวจจับและชะลอการลุกลามของไฟป่าด้วย AI – IoT ร่วมกับแนวกันไฟแบบเปียกและระบบแจ้งเตือนแบบเรียลไทม์",
  "Smart Med Box เครื่องจ่ายยาอัจฉริยะ (The Intelligent Medication Dispenser)",
  "นวัตกรรมสวมใส่อัจฉริยะสำหรับตรวจจับและแจ้งเตือนพฤติกรรมเสี่ยงต่อโรคเดอกาแวง ด้วยปัญญาประดิษฐ์",
  "การพัฒนาอุปกรณ์การตรวจวัดอัตราการเต้นของหัวใจและค่าความอิ่มตัวของออกซิเจนในเลือดด้วย MAX30102 และ ESP32 พร้อมระบบแจ้งเตือนผ่าน LINE messaging API",
  "Bird-Free Zone: นวัตกรรมป้องกันและขับไล่นกพิราบระบบทวิภาคเพื่อสุขอนามัยในโรงเรียนพะเยาพิทยาคม",
  "ระบบตรวจวัดอัตราการเต้นของหัวใจต้นแบบ IoT ด้วยเซนเซอร์ MAX30102 และการแสดงผลแบบ Real-time ผ่านเว็บแอปพลิเคชัน",
  "ตู้อบแห้งอัจฉริยะเพื่อการถนอมอาหาร",
  "การพัฒนาระบบประมวลผลภาพฉลากยาและแปลงข้อความเป็นเสียงภาษากะเหรี่ยง",
  "สถาปัตยกรรมน้ำหนักเบาในการประมวลผลมิติสูง เพื่อการรู้จำรูปแบบที่ประหยัดพลังงานบนอุปกรณ์ปลายทาง",
  "Safe Gate Ai",
  "เรื่อง หมวกตรวจจับสิ่งกีดขวางด้วยเซนเซอร์สำหรับผู้พิการทางสายตา (Smart Cap For The Visually Impaired)",
  "เครื่องฟื้นฟูเอ็นร้อยหวายแบบควบคุมองศาเพื่อการฟื้นฟูข้อเท้า",
  "ระบบตรวจจับอารมณ์อัจฉริยะ (Smart Emotion Detection)",
  "เรขาคณิตแฟร็กทัลกับการวินิจฉัยไฝมะเร็งผิวหนังโดยใช้ปัญญาประดิษฐ์",
  "SK HEATSTROKE ZERO COMMAND ระบบสมองกลอัจฉริยะเพื่อคัดกรอง ประเมินระดับความเสี่ยง และช่วยเหลือภาวะฮีทสโตรกแบบเรียลไทม์",
  "BurnWise: AI-Based Microclimate Decision Support System for Safe Prescribed Burning.",
  "ออดประตูอัจฉริยะ-32"
];

export default function App() {
  // Load projects from localStorage or use defaults
  const [projects, setProjects] = useState(() => {
    try {
      const item = window.localStorage.getItem('stem-scoring-projects-v1');
      if (item) return JSON.parse(item);
    } catch (error) {
      console.error("Error reading localStorage", error);
    }
    
    // Default sample data loaded from PROJECT_LIST
    return PROJECT_LIST.map((name, index) => ({
      id: (index + 1).toString(),
      number: (index + 1).toString().padStart(2, '0'),
      name: name,
      status: 'pending',
      scores: {},
      comments: ''
    }));
  });

  const [activeProject, setActiveProject] = useState(null);
  const [expandedRubrics, setExpandedRubrics] = useState({}); // <--- เพิ่มสถานะควบคุมการเปิดปิด Rubric

  const toggleRubric = (id) => {
    setExpandedRubrics(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Save to localStorage whenever projects change
  useEffect(() => {
    window.localStorage.setItem('stem-scoring-projects-v1', JSON.stringify(projects));
  }, [projects]);

  const getScoreValue = (val) => {
    const num = parseInt(val);
    return isNaN(num) ? 0 : num;
  };

  const calculateTotal = (scores) => {
    if (!scores) return 0;
    return CRITERIA.reduce((sum, c) => sum + getScoreValue(scores[c.id]), 0);
  };

  const exportCSV = () => {
    const headers = ['ลำดับ/บูธ (Booth)', 'ชื่อโครงงาน (Project Name)', ...CRITERIA.map(c => c.label.replace(/,/g, ' ')), 'รวมคะแนน (Total)', 'ข้อเสนอแนะ (Comments)'];
    const rows = projects.map(p => {
      const scores = CRITERIA.map(c => getScoreValue(p.scores[c.id]));
      const total = calculateTotal(p.scores);
      const safeComment = p.comments ? `"${p.comments.replace(/"/g, '""')}"` : '""';
      return [p.number, p.name, ...scores, total, safeComment];
    });
    
    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "ผลการให้คะแนน_46ICT11.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openProject = (project) => {
    setActiveProject({ ...project }); // Create a copy for editing
  };

  const addNewProject = () => {
    setActiveProject({
      id: Date.now().toString(),
      number: '',
      name: '',
      status: 'pending',
      scores: {},
      comments: ''
    });
  };

  const saveAndCloseProject = () => {
    if (!activeProject) return;

    // Ignore if completely empty
    if (!activeProject.number && !activeProject.name && Object.keys(activeProject.scores).length === 0) {
      setActiveProject(null);
      return;
    }

    const updatedProject = { ...activeProject, status: 'completed' };
    
    setProjects(prevProjects => {
      const exists = prevProjects.some(p => p.id === activeProject.id);
      if (exists) {
        return prevProjects.map(p => p.id === activeProject.id ? updatedProject : p);
      } else {
        return [...prevProjects, updatedProject];
      }
    });
    
    setActiveProject(null);
  };

  const handleScoreChange = (criteriaId, value) => {
    const max = CRITERIA.find(c => c.id === criteriaId).max;
    let val = parseInt(value);
    if (isNaN(val)) val = '';
    else if (val < 0) val = 0;
    else if (val > max) val = max;

    setActiveProject(prev => ({
      ...prev,
      scores: { ...prev.scores, [criteriaId]: val }
    }));
  };

  const handleFieldChange = (field, value) => {
    setActiveProject(prev => ({ ...prev, [field]: value }));
  };

  if (activeProject) {
    // FORM VIEW
    const currentTotal = calculateTotal(activeProject.scores);
    const maxTotal = CRITERIA.reduce((sum, c) => sum + c.max, 0);

    return (
      <div className="min-h-screen bg-slate-50 font-sans pb-24">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-blue-700 text-white p-4 shadow-md flex items-center justify-between">
          <button onClick={saveAndCloseProject} className="p-2 -ml-2 rounded-full hover:bg-blue-600 active:bg-blue-800 transition-colors">
            <BackIcon />
          </button>
          <div className="font-bold text-lg">แบบประเมินคะแนน</div>
          <div className="bg-blue-800 px-3 py-1 rounded-full text-sm font-semibold border border-blue-600">
            {currentTotal}/{maxTotal}
          </div>
        </div>

        <div className="p-4 max-w-2xl mx-auto">
          {/* Project Info */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6">
            <div className="flex gap-4">
              <div className="w-1/3">
                <label className="block text-sm font-medium text-slate-600 mb-1">หมายเลข/บูธ</label>
                <input 
                  type="text" 
                  placeholder="เช่น 01"
                  value={activeProject.number} 
                  onChange={e => handleFieldChange('number', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none font-bold"
                />
              </div>
              <div className="w-2/3">
                <label className="block text-sm font-medium text-slate-600 mb-1">ชื่อโครงงาน/ทีม</label>
                <input 
                  type="text" 
                  placeholder="ระบุชื่อโครงงาน..."
                  value={activeProject.name} 
                  onChange={e => handleFieldChange('name', e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Criteria List */}
          <h2 className="text-lg font-bold text-slate-800 mb-3 px-1">เกณฑ์การให้คะแนน</h2>
          {CRITERIA.map(c => (
            <div key={c.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 mb-4">
              <div className="flex justify-between items-start mb-3">
                <div className="pr-4">
                  <label className="font-semibold text-slate-800 block">{c.label}</label>
                  {c.description && <p className="text-xs text-slate-500 mt-1 leading-snug">{c.description}</p>}
                </div>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded whitespace-nowrap border border-blue-100 mt-0.5">
                  เต็ม {c.max}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min="0" max={c.max} 
                  value={activeProject.scores[c.id] || 0}
                  onChange={e => handleScoreChange(c.id, e.target.value)}
                  className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <input 
                  type="number" 
                  inputMode="numeric" pattern="[0-9]*"
                  min="0" max={c.max}
                  value={activeProject.scores[c.id] !== undefined ? activeProject.scores[c.id] : ''}
                  onChange={e => handleScoreChange(c.id, e.target.value)}
                  className="w-16 p-2 text-center border border-slate-300 rounded-lg text-xl font-bold text-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-inner bg-slate-50"
                />
              </div>

              {/* ส่วนเพิ่มใหม่: ปุ่มและรายการ Rubric แบบละเอียด */}
              <div className="mt-4 border-t border-slate-100 pt-3">
                <button 
                  onClick={() => toggleRubric(c.id)}
                  className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:text-blue-800 bg-blue-50 py-1.5 px-3 rounded-lg transition-colors w-full justify-center border border-blue-100"
                >
                  <svg className={`w-4 h-4 transition-transform ${expandedRubrics[c.id] ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  {expandedRubrics[c.id] ? 'ซ่อนเกณฑ์การให้คะแนน' : 'ดูเกณฑ์การให้คะแนนแบบละเอียด'}
                </button>
                
                {expandedRubrics[c.id] && (
                  <div className="mt-3 flex flex-col gap-2">
                    {c.rubrics.map((r, i) => (
                      <div 
                        key={i} 
                        onClick={() => handleScoreChange(c.id, r.range.split('-').pop())}
                        className={`p-2.5 rounded-lg border text-sm flex gap-3 items-start cursor-pointer hover:opacity-80 active:scale-[0.98] transition-transform shadow-sm ${r.color}`}
                        title="คลิกเพื่อเลือกคะแนนสูงสุดของเกณฑ์นี้"
                      >
                        <div className="font-bold whitespace-nowrap min-w-[3.5rem] text-center bg-white/60 px-1.5 py-0.5 rounded shadow-sm">{r.range}</div>
                        <div className="leading-snug">
                          <span className="font-bold block mb-0.5">{r.level}</span>
                          <span className="opacity-90 text-xs">{r.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {/* สิ้นสุดส่วน Rubric */}

            </div>
          ))}

          {/* Comments */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mt-6">
            <label className="block font-semibold text-slate-800 mb-2">ข้อเสนอแนะเพิ่มเติม (Comments)</label>
            <textarea 
              rows="3"
              placeholder="พิมพ์ข้อเสนอแนะที่นี่..."
              value={activeProject.comments}
              onChange={e => handleFieldChange('comments', e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
            ></textarea>
          </div>
        </div>

        {/* Sticky Bottom Save Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-sm border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="max-w-2xl mx-auto">
            <button 
              onClick={saveAndCloseProject} 
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl font-bold text-lg shadow-md transition-colors flex justify-center items-center gap-2"
            >
              บันทึกคะแนน (Save)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // LIST VIEW
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <div className="bg-blue-700 text-white p-5 shadow-md rounded-b-2xl mb-4">
        <h1 className="font-bold text-xl mb-1">แอปให้คะแนนกรรมการ</h1>
        <p className="text-blue-200 text-sm">การแข่งขันโครงงาน STEM และนวัตกรรม</p>
        
        <div className="mt-4 flex gap-3">
          <button 
            onClick={exportCSV}
            className="flex-1 flex items-center justify-center bg-white/20 hover:bg-white/30 backdrop-blur-sm py-2 px-4 rounded-lg text-sm font-medium transition-colors"
          >
            <DownloadIcon /> ส่งออกไฟล์ Excel
          </button>
        </div>
      </div>

      {/* Projects List */}
      <div className="p-4 max-w-2xl mx-auto pb-24">
        <div className="flex justify-between items-center mb-4 px-1">
          <h2 className="font-bold text-slate-700">รายการประเมินทั้งหมด ({projects.length})</h2>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-xl border border-dashed border-slate-300">
            <p className="text-slate-400">ยังไม่มีรายการประเมิน<br/>กดปุ่ม + ด้านล่างเพื่อเพิ่ม</p>
          </div>
        ) : (
          projects.map(p => (
            <div 
              key={p.id} 
              onClick={() => openProject(p)} 
              className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-3 flex items-center justify-between active:scale-[0.98] transition-transform cursor-pointer hover:border-blue-300"
            >
              <div className="flex-1 min-w-0 pr-4">
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="font-black text-xl text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md min-w-[3rem] text-center">
                    {p.number || '-'}
                  </span>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold whitespace-nowrap ${p.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {p.status === 'completed' ? 'ให้คะแนนแล้ว' : 'รอให้คะแนน'}
                  </span>
                </div>
                <p className="text-slate-600 text-sm truncate font-medium">{p.name || 'ไม่ได้ระบุชื่อโครงงาน'}</p>
              </div>
              
              {p.status === 'completed' ? (
                <div className="text-right flex-shrink-0">
                  <div className="text-2xl font-black text-blue-600 leading-none">{calculateTotal(p.scores)}</div>
                  <div className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-wider">Total</div>
                </div>
              ) : (
                <div className="text-slate-300 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Floating Action Button (FAB) */}
      <button 
        onClick={addNewProject} 
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-600/30 flex items-center justify-center hover:bg-blue-700 active:bg-blue-800 active:scale-95 transition-all z-10"
      >
        <PlusIcon />
      </button>
    </div>
  );
}