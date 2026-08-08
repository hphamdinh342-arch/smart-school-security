import { useState } from "react";
import "./App.css";

const sensors = [
  {
    id: "temperature",
    icon: "🌡️",
    title: "Nhiệt độ",
    value: "30.5°C",
    status: "🟢 Bình thường",
    description: "Theo dõi nhiệt độ và phát hiện mức tăng bất thường.",
    ai: "Nhiệt độ hiện tại ổn định.",
    history: [
      ["09:00", 29.2],
      ["09:15", 29.8],
      ["09:30", 30.1],
      ["09:45", 30.5],
    ],
  },

  {
    id: "humidity",
    icon: "💧",
    title: "Độ ẩm",
    value: "72%",
    status: "🟢 Bình thường",
    description:
      "Theo dõi độ ẩm và tốc độ thay đổi để phát hiện khả năng mưa.",
    ai: "Độ ẩm hiện tại đang ở mức bình thường.",
    history: [
      ["09:00", 66],
      ["09:15", 68],
      ["09:30", 70],
      ["09:45", 72],
    ],
  },

  {
    id: "air",
    icon: "🌫️",
    title: "Không khí",
    value: "Tốt",
    status: "🟢 An toàn",
    description: "Theo dõi khói và khí gas bằng cảm biến MQ2.",
    ai: "Chất lượng không khí hiện tại tốt.",
    history: [
      ["09:00", 25],
      ["09:15", 31],
      ["09:30", 28],
      ["09:45", 24],
    ],
  },

  {
    id: "fire",
    icon: "🔥",
    title: "Cháy",
    value: "Không phát hiện",
    status: "🟢 An toàn",
    description: "Theo dõi tín hiệu từ cảm biến Flame để phát hiện lửa.",
    ai: "Không phát hiện dấu hiệu cháy.",
    history: [
      ["09:00", 5],
      ["09:15", 4],
      ["09:30", 3],
      ["09:45", 2],
    ],
  },

  {
    id: "water",
    icon: "🌊",
    title: "Ngập nước",
    value: "Khô ráo",
    status: "🟢 An toàn",
    description:
      "Theo dõi cảm biến nước để phát hiện ngập hoặc rò rỉ.",
    ai: "Không phát hiện nước bất thường.",
    history: [
      ["09:00", 5],
      ["09:15", 5],
      ["09:30", 4],
      ["09:45", 3],
    ],
  },
];

function App() {
  const [selectedSensor, setSelectedSensor] = useState(null);

  // ================= DASHBOARD CON =================

  if (selectedSensor) {
    const maxValue = Math.max(
      ...selectedSensor.history.map((item) => item[1])
    );

    return (
      <div className="app">

        <header className="header">

          <div>
            <h1>🏫 SMART SCHOOL</h1>
            <p>Hệ thống an ninh thông minh AI & IoT</p>
          </div>

          <div className="system-status">
            🟢 Hệ thống Online
          </div>

        </header>

        <main className="dashboard">

          {/* QUAY LẠI */}

          <button
            className="back-button"
            onClick={() => setSelectedSensor(null)}
          >
            ← Quay lại Dashboard
          </button>

          {/* HEADER CẢM BIẾN */}

          <div className="detail-header">

            <div className="detail-icon">
              {selectedSensor.icon}
            </div>

            <div>
              <h2>{selectedSensor.title}</h2>

              <p>
                {selectedSensor.description}
              </p>
            </div>

          </div>

          {/* GIÁ TRỊ HIỆN TẠI */}

          <div className="detail-value-card">

            <p>GIÁ TRỊ HIỆN TẠI</p>

            <h1>
              {selectedSensor.value}
            </h1>

            <span>
              {selectedSensor.status}
            </span>

          </div>

          {/* ================= BIỂU ĐỒ ================= */}

          <section className="chart-card">

            <div className="chart-header">

              <div>
                <h2>📈 Biểu đồ dữ liệu</h2>

                <p>
                  Dữ liệu theo thời gian
                </p>
              </div>

              <span className="chart-live">
                <span className="live-dot"></span>
                LIVE DATA
              </span>

            </div>

            <div className="chart">

              {selectedSensor.history.map(
                ([time, value], index) => {

                  const height =
                    maxValue > 0
                      ? Math.max(
                          (value / maxValue) * 85,
                          15
                        )
                      : 20;

                  return (
                    <div
                      className="chart-column"
                      key={index}
                    >

                      <div
                        className="chart-bar"
                        style={{
                          height: `${height}%`,
                          animationDelay: `${index * 0.12}s`,
                        }}
                      >

                        <span>
                          {value}
                        </span>

                      </div>

                      <small>
                        {time}
                      </small>

                    </div>
                  );

                }
              )}

            </div>

          </section>

          {/* ================= TIMELINE ================= */}

          <section className="history-card">

            <h2>📜 Timeline</h2>

            <div className="timeline">

              {selectedSensor.history.map(
                ([time, value], index) => (

                  <div
                    className="timeline-row"
                    key={index}
                    style={{
                      animationDelay: `${index * 0.12}s`,
                    }}
                  >

                    <div className="timeline-point">
                      ●
                    </div>

                    <strong>
                      {time}
                    </strong>

                    <span>
                      {value}
                    </span>

                    <small>
                      Dữ liệu cảm biến
                    </small>

                  </div>

                )
              )}

            </div>

          </section>

          {/* ================= AI ================= */}

          <section className="detail-ai">

            <div className="ai-icon">
              🤖
            </div>

            <div>

              <h2>AI Advisor</h2>

              <p>
                {selectedSensor.ai}
              </p>

              <div className="ai-status">
                🟢 Hệ thống đánh giá an toàn
              </div>

            </div>

          </section>

        </main>

      </div>
    );
  }

  // ================= DASHBOARD TỔNG =================

  return (
    <div className="app">

      <header className="header">

        <div>

          <h1>🏫 SMART SCHOOL</h1>

          <p>
            Hệ thống an ninh thông minh AI & IoT
          </p>

        </div>

        <div className="system-status">
          🟢 Hệ thống Online
        </div>

      </header>

      <main className="dashboard">

        <h2>Dashboard tổng</h2>

        <p className="subtitle">
          Trạng thái an ninh hiện tại của trường học
        </p>

        <div className="sensor-grid">

          {sensors.map((sensor, index) => (

            <div
              className={`sensor-card ${sensor.id}`}
              key={sensor.id}
              onClick={() =>
                setSelectedSensor(sensor)
              }
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >

              <div className="icon">
                {sensor.icon}
              </div>

              <h3>
                {sensor.title}
              </h3>

              <div className="value">
                {sensor.value}
              </div>

              <span>
                {sensor.status}
              </span>

              <button
                className="view-button"
                onClick={(event) => {

                  event.stopPropagation();

                  setSelectedSensor(sensor);

                }}
              >
                📊 Xem Dashboard →
              </button>

            </div>

          ))}

        </div>

        {/* ================= AI TỔNG ================= */}

        <section className="ai-panel">

          <div className="ai-icon">
            🤖
          </div>

          <div>

            <h2>
              AI Security Advisor
            </h2>

            <p>
              Hiện tại hệ thống không phát hiện
              dấu hiệu nguy hiểm.
            </p>

            <strong>
              🟢 Mức độ an toàn: 96%
            </strong>

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;