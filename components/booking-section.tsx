"use client";

import { useState } from "react";

const submittedMessage =
  "我們已收到你的預約需求，將會盡快透過電話或 Line 與你確認服務細節。";

const defaultMessage =
  "送出表單後，我們會透過電話或 Line 與你聯繫，確認毛孩狀態與預約時段。";

const serviceOptions = [
  "基礎洗護美容",
  "造型修剪",
  "貓咪洗護",
  "局部整理照護",
];

export function BookingSection() {
  const [isSent, setIsSent] = useState(false);

  return (
    <section className="section booking-section" id="booking">
      <div className="container booking-layout">
        <div>
          <p className="eyebrow">Booking</p>
          <h2>預約前先聊聊需求</h2>
          <p className="section-copy">
            你可以先留下毛孩基本資訊與想預約的服務，我們會依照體型、毛況與個性狀態，
            協助安排最適合的時段與照護流程。
          </p>
          <div className="contact-list">
            <a href="tel:02-1234-5678">02-1234-5678</a>
            <a href="https://example.com" target="_blank" rel="noreferrer">
              Line 線上詢問
            </a>
            <span>台北市大安區安和路一段 99 巷 4 號</span>
            <span>營業時間：10:00 - 19:00，週二公休</span>
          </div>
        </div>
        <form className="booking-card">
          <label>
            飼主姓名
            <input type="text" placeholder="例如：林小姐" />
          </label>
          <label>
            毛孩資訊
            <input type="text" placeholder="例如：比熊 / 5 歲 / 小型犬" />
          </label>
          <label>
            預約服務項目
            <select>
              {serviceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label>
            補充說明
            <textarea
              rows={4}
              placeholder="可填寫毛孩個性、皮膚狀況、特殊需求或希望時段"
            />
          </label>
          <button
            className="button button-primary"
            type="button"
            onClick={() => setIsSent(true)}
          >
            送出預約需求
          </button>
          <p className={`form-note${isSent ? " is-sent" : ""}`}>
            {isSent ? submittedMessage : defaultMessage}
          </p>
        </form>
      </div>
    </section>
  );
}
