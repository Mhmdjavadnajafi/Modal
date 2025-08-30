import './App.css'
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";

const PickerColumn = ({ min, max, value, onChange, borderSides }) => {
  const visibleCount = 5;
  const itemHeight = 45;
  const startY = useRef(null);
  const isDragging = useRef(false);

  const getNumbers = () => {
    const numbers = [];
    for (let i = value - visibleCount; i <= value + visibleCount; i++) {
      if (i >= min && i <= max){
        if(i < 10){
          numbers.push(`0${i}`)
        }else{
          numbers.push(i)
        }
      };
    }
    return numbers;
  };

  const handleTouchStart = (e) => {
    startY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    if (startY.current === null) return;
    const deltaY = e.touches[0].clientY - startY.current;
    if (Math.abs(deltaY) > itemHeight) {
      if (deltaY > 0) {
        onChange(Math.max(value - 1, min));
      } else {
        onChange(Math.min(value + 1, max));
      }
      startY.current = e.touches[0].clientY;
    }
  };

  const handleWheel = (e) => {
    if (e.deltaY > 0) {
      onChange(Math.min(value + 1, max));
    } else {
      onChange(Math.max(value - 1, min));
    }
  };

  const handleMouseDown = (e) => {
    startY.current = e.clientY;
    isDragging.current = true;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current || startY.current === null) return;
    const deltaY = e.clientY - startY.current;
    if (Math.abs(deltaY) > itemHeight) {
      if (deltaY > 0) {
        onChange(Math.max(value - 1, min));
      } else {
        onChange(Math.min(value + 1, max));
      }
      startY.current = e.clientY;
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    startY.current = null;
  };

  const numbers = getNumbers();

  const borderStyle = {
    borderLeft: borderSides?.includes("left") ? "1px solid #ddd" : "none",
    borderRight: borderSides?.includes("right") ? "1px solid #ddd" : "none",
  };

  return (
    <div style={{ textAlign: "center" }} className='vazir-light'>
      <div
        className='btn'
        onClick={() => onChange(Math.max(value - 1, min))}
        style={{
          cursor: "pointer",
          width: "110px",
          padding: "6px",
          fontSize: "22px",
          color: '#AFAFAF',
          marginBottom: '1rem',
          borderRadius: '0.3rem',
          display: "flex",
          justifyContent: "center",
          alignItems: 'center'
        }}
      >
        <IoIosArrowUp />
      </div>

      <div
        style={{
          width: "110px",
          height: "300px",
          overflow: "hidden",
          margin: "10px auto",
          borderRadius: "10px",
          backgroundColor: "#fff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          touchAction: "none",
          userSelect: "none",
          ...borderStyle,
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {numbers.map((num) => {
          const offset = num - value;
          const scale = offset === 0 ? 1.4 : 1 - Math.abs(offset) * 0.08;
          const opacity = offset === 0 ? 1 : 0.4;
          const y = offset * itemHeight;

          return (
            <motion.div
              className='numberPersian'
              key={num}
              animate={{ y, scale, opacity }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{
                position: "absolute",
                fontSize: offset === 0 ? "25px" : "20px",
                color: offset === 0 ? "#000" : "#888",
                fontWeight: offset === 0 ? "bold" : "normal",
                lineHeight: `${itemHeight}px`,
                textAlign: "center",
                width: "100%",
              }}
              onClick={() => onChange(num)}
            >
              {num}
            </motion.div>
          );
        })}
      </div>

      <div className='btn'
        onClick={() => onChange(Math.min(value + 1, max))}
        style={{
          cursor: "pointer",
          width: "110px",
          padding: "6px",
          fontSize: "22px",
          color: '#AFAFAF',
          marginTop: '1rem',
          borderRadius: '0.3rem',
          display: "flex",
          justifyContent: "center",
          alignItems: 'center'
        }}
      >
        <IoIosArrowDown />
      </div>
    </div>
  );
};

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [day, setDay] = useState(18);
  const [month, setMonth] = useState(1);
  const [year, setYear] = useState(1400);

  return (
    <div>
      <button
        onClick={() => setIsModalOpen(true)}
        style={{ padding: "12px 24px", fontSize: "18px", cursor: "pointer" }}
      >
        باز کردن مودال
      </button>

      {isModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            direction: "rtl",
          }}
        >
          <div
            style={{
              width: "450px",
              height: "550px",
              backgroundColor: "white",
              borderRadius: "12px",
              padding: "20px",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent: "flex-start",
                alignItems: "center",
                marginBottom: "20px",
                fontSize: "18px",
                fontWeight: "bold",
                gap: "1rem",
                color: '#555555',
              }} className='vazir-medium'
            >
              <span>تاریخ تولد:</span>
              <span>
                {year}/{month}/{day}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "20px",
              }}
            >
              <PickerColumn min={1} max={31} value={day} onChange={setDay} />
              <PickerColumn
                min={1}
                max={12}
                value={month}
                onChange={setMonth}
                borderSides={["left", "right"]}
              />
              <PickerColumn min={1300} max={1450} value={year} onChange={setYear} />
            </div>
            <div style={{
              justifySelf: "flex-start",
              width: "100%",
              display: "flex",
              marginTop: '1rem',
              height: '3rem',
              alignItems: 'center',
              gap:'2rem'
            }}>
              <button className='vazir-medium' onClick={() => setIsModalOpen(false)} style={{
                height: '100%', flex: '3', borderRadius: "10px", border: '0', color:'#5c5c5cff',fontWeight:'bold',fontSize:'1.1rem',cursor:'pointer'}}>ذخیره اطلاعات</button>
              <button onClick={() => setIsModalOpen(false)} className='vazir-medium' style={{
                height: '100%', flex: '2', borderRadius: "10px", border: '1px solid red', color: '#5c5c5cff', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer'
}}>برگشت</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App
