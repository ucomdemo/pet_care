"use client";

import { useState } from "react";

const submittedMessage =
  "我們已收到你的預約需求，將會盡快透過電話、Line 或社群私訊與你確認服務細節。";

const defaultMessage =
  "送出表單後，我們會於營業時間內聯繫你，確認毛孩狀態、服務內容與可預約時段。";

const serviceOptions = [
  "基礎洗護美容",
  "貓咪專屬洗護",
  "造型修剪",
  "局部清潔與加購",
];

const socialLinks = [
  {
    name: "Line",
    handle: "官方客服",
    href: "https://line.me/",
  },
  {
    name: "Threads",
    handle: "@mimimiao.petcare",
    href: "https://www.threads.net/@mimimiao.petcare",
  },
  {
    name: "X",
    handle: "@mimimiao_pet",
    href: "https://x.com/mimimiao_pet",
  },
  {
    name: "Instagram",
    handle: "@mimimiao.petcare",
    href: "https://www.instagram.com/mimimiao.petcare/",
  },
];

export function BookingSection() {
  const [isSent, setIsSent] = useState(false);
  const tomorrowAtNine = new Date();
  tomorrowAtNine.setDate(tomorrowAtNine.getDate() + 1);
  tomorrowAtNine.setHours(9, 0, 0, 0);
  const defaultBookingDateTime = `${tomorrowAtNine.getFullYear()}-${String(
    tomorrowAtNine.getMonth() + 1,
  ).padStart(2, "0")}-${String(tomorrowAtNine.getDate()).padStart(
    2,
    "0",
  )}T${String(tomorrowAtNine.getHours()).padStart(2, "0")}:${String(
    tomorrowAtNine.getMinutes(),
  ).padStart(2, "0")}`;

  return (
    <section className="section booking-section" id="booking">
      <div className="container booking-layout">
        <div className="booking-copy">
          <p className="eyebrow">Booking</p>
          <h2>預約與聯絡方式</h2>
          <p className="section-copy">
            可透過電話、Line 與各大社群媒體先傳送毛孩資訊，我們會依照體型、毛況與時段安排最適合的美容流程，
            也能先提供初步服務建議與到店提醒。
          </p>

          <div className="contact-panel">
            <div className="contact-list">
              <a href="tel:02-1234-5678">02-1234-5678</a>
              <a href="https://line.me/" target="_blank" rel="noreferrer">
                Line 線上客服
              </a>
              <span>臺北市松山區復興北路99號14樓</span>
              <span>營業時間 10:00 - 19:00，採預約制服務</span>
            </div>

            <div className="social-card" aria-label="社群聯絡方式">
              <p className="social-card-title">社群私訊</p>
              <div className="social-grid">
                {socialLinks.map((item) => (
                  <a
                    key={item.name}
                    className="social-link"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <strong>{item.name}</strong>
                    <span>{item.handle}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <form className="booking-card">
          <label>
            毛孩名字
            <input type="text" placeholder="例如：Momo" />
          </label>
          <label>
            品種／年齡
            <input type="text" placeholder="例如：柴犬 / 5 歲" />
          </label>
          <label>
            想預約的服務
            <select defaultValue={serviceOptions[0]}>
              {serviceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label>
            預約日期
            <input type="datetime-local" defaultValue={defaultBookingDateTime} />
          </label>
          <label>
            備註需求
            <textarea
              rows={4}
              placeholder="可先說明毛量、是否怕吹風、是否有皮膚狀況，或希望預約的日期時段。"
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
