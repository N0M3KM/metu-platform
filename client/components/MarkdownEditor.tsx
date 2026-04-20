import { useMemo } from "react";


const MarkdownEditor = ({ value, onChange }) => {
  const options = useMemo(() => {
    return {
      autofocus: false,
      spellChecker: false,
      // เลือกเฉพาะปุ่มที่ต้องการ: bold, italic, 
      // สำหรับสีและจัดตำแหน่งใน Markdown มาตรฐานอาจจะต้องใช้ syntax 
      // แต่เราสามารถใส่ปุ่มเพิ่มได้หากต้องการ
      toolbar: ["bold", "italic", "|", "unordered-list", "ordered-list", "|", "preview"],
    };
  }, []);

  return (
    <div className="markdown-container">
      <SimpleMDE 
        value={value} 
        onChange={onChange} 
        options={options} 
      />
    </div>
  );
};