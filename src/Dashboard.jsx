import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import './Dashboard.css'
import map from "../assets/map.png";

const visitorData = [
  { month: 'Jan', loyal: 220, newC: 180, unique: 260 },
  { month: 'Feb', loyal: 260, newC: 240, unique: 200 },
  { month: 'Mar', loyal: 180, newC: 300, unique: 240 },
  { month: 'Apr', loyal: 240, newC: 260, unique: 300 },
  { month: 'May', loyal: 300, newC: 200, unique: 260 },
  { month: 'Jun', loyal: 260, newC: 340, unique: 220 },
  { month: 'Jul', loyal: 340, newC: 380, unique: 300 },
  { month: 'Aug', loyal: 300, newC: 260, unique: 340 },
  { month: 'Sept', loyal: 260, newC: 220, unique: 260 },
  { month: 'Oct', loyal: 220, newC: 280, unique: 220 },
  { month: 'Nov', loyal: 280, newC: 240, unique: 280 },
  { month: 'Dec', loyal: 240, newC: 200, unique: 240 },
]

const revenueData = [
  { day: 'Monday', online: 14000, offline: 20000 },
  { day: 'Tuesday', online: 18000, offline: 12000 },
  { day: 'Wednesday', online: 24000, offline: 16000 },
  { day: 'Thursday', online: 10000, offline: 15000 },
  { day: 'Friday', online: 20000, offline: 24000 },
  { day: 'Saturday', online: 14000, offline: 20000 },
  { day: 'Sunday', online: 16000, offline: 12000 },
]

const satisfactionData = [
  { name: 'W1', lastMonth: 30, thisMonth: 45 },
  { name: 'W2', lastMonth: 55, thisMonth: 50 },
  { name: 'W3', lastMonth: 40, thisMonth: 60 },
  { name: 'W4', lastMonth: 60, thisMonth: 55 },
  { name: 'W5', lastMonth: 45, thisMonth: 70 },
  { name: 'W6', lastMonth: 65, thisMonth: 60 },
  { name: 'W7', lastMonth: 50, thisMonth: 65 },
]

const targetData = [
  { month: 'Jan', reality: 60, target: 90 },
  { month: 'Feb', reality: 75, target: 85 },
  { month: 'Mar', reality: 55, target: 95 },
  { month: 'Apr', reality: 80, target: 100 },
  { month: 'May', reality: 65, target: 88 },
  { month: 'June', reality: 90, target: 92 },
  { month: 'July', reality: 70, target: 96 },
]

const volumeData = [
  { day: 'Mon', volume: 105, service: 75,voltop:180 },
  { day: 'Tue', volume: 70, service: 40,voltop:110 },
  { day: 'Wed', volume: 100, service: 60,voltop:160 },
  { day: 'Thu', volume: 88, service: 50,voltop:158},
  { day: 'Fri', volume: 92, service: 58, voltop:150 },
]

const statCards = [
  { label: 'Total Sales', value: '$1k', change: '+8% from yesterday', color: 'pink', icon: 'sales' },
  { label: 'Total Order', value: '300', change: '+5% from yesterday', color: 'peach', icon: 'order' },
  { label: 'Product Sold', value: '5', change: '+1.2% from yesterday', color: 'green', icon: 'product' },
  { label: 'New Customers', value: '8', change: '0.5% from yesterday', color: 'purple', icon: 'customer' },
]

const topProducts = [
  { rank: '01', name: 'Home Decor Range', popularity: 45, sales: '45%',color:"blue" },
  { rank: '02', name: 'Disney Princess Pink Bag 18"', popularity: 29, sales: '29%',color: "green",
    background: "rgb(140 217 176)" },
  { rank: '03', name: 'Bathroom Essentials', popularity: 18, sales: '18%',    color: "purple",
    background: "rgb(202 176 251)" },
  { rank: '04', name: 'Apple Smartwatches', popularity: 25, sales: '25%',color:"yellow",background:"#f5a623" },
]

const countries = [
  { name: 'USA', top: '32%', left: '18%', color: '#ff6b6b' },
  { name: 'Brazil', top: '68%', left: '27%', color: '#ff6b6b' },
  { name: 'UK', top: '25%', left: '51%', color: '#3aa76d' },
  { name: 'India', top: '43%', left: '75%', color: '#9b6cf5' },
  { name: 'Australia', top: '78%', left: '81%', color: '#f5a623' },
]

function StatIcon({ icon }) {
  switch (icon) {
    case 'sales':
      return (
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
          <rect x="4" y="13" width="3.4" height="7" rx="1" fill="white" />
          <rect x="10.3" y="8" width="3.4" height="12" rx="1" fill="white" />
          <rect x="16.6" y="4" width="3.4" height="16" rx="1" fill="white" />
        </svg>
      )
    case 'order':
      return (
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
          <path d="M4 6h16l-1.5 10a2 2 0 01-2 1.7H7.5a2 2 0 01-2-1.7L4 6z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 6V5a4 4 0 018 0v1" stroke="white" strokeWidth="1.8" />
        </svg>
      )
    case 'product':
      return (
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
          <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.8" />
          <path d="M8 12.3l2.5 2.5L16 9.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'customer':
      return (
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
          <circle cx="12" cy="8.2" r="3.2" stroke="white" strokeWidth="1.8" />
          <path d="M5 20c1-3.5 4-5.5 7-5.5s6 2 7 5.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    default:
      return null
  }
}

function ChartCard({ title, subtitle, action, className = '', children }) {
  return (
    <div className={`card chart-card ${className}`}>
      <div className="card-header">
        <div>
          <h3 className="card-title">{title}</h3>
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  )
}

export default function Dashboard() {
  return (
    <main className="dashboard">
      <section className="stats-row">
        {statCards.map((stat) => (
          <div className={`stat-card stat-card--${stat.color}`} key={stat.label}>
            <span className={`stat-icon stat-icon--${stat.color}`}>
              <StatIcon icon={stat.icon} />
            </span>
            <p className="stat-value">{stat.value}</p>
            <p className="stat-label">{stat.label}</p>
            <span className="stat-change">{stat.change}</span>
          </div>
        ))}
      </section>

      <section className="dashboard-grid dashboard-grid--top">
        <ChartCard
          title="Today's Sales"
          subtitle="Sales Summary"
          className="sales-summary-card"
          action={
            <button className="export-btn">
              <svg viewBox="0 0 20 20" width="14" height="14" fill="none">
                <path d="M10 3v9M6.5 8.5L10 12l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 15h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Export
            </button>
          }
        >
          <div className="sales-summary-body">
            {statCards.map((stat) => (
              <div className={`mini-stat mini-stat--${stat.color}`} key={stat.label}>
                <span className={`stat-icon stat-icon--${stat.color}`}>
                  <StatIcon icon={stat.icon} />
                </span>
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
                <span className="stat-change">{stat.change}</span>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Visitor Insights" className="visitor-card">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={visitorData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#eef0f5" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9497a8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9497a8' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Line type="monotone" dataKey="loyal" stroke="#9b6cf5" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="newC" stroke="#ff6b6b" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="unique" stroke="#3aa76d" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <div className="legend">
            <span className="legend-item"><i style={{ background: '#9b6cf5' }} />Loyal Customers</span>
            <span className="legend-item"><i style={{ background: '#ff6b6b' }} />New Customers</span>
            <span className="legend-item"><i style={{ background: '#3aa76d' }} />Unique Customers</span>
          </div>
        </ChartCard>
      </section>

      <section className="dashboard-grid dashboard-grid--mid">
        <ChartCard title="Total Revenue" className="revenue-card">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barGap={4}>
              <CartesianGrid vertical={false} stroke="#eef0f5" />
              <XAxis dataKey="day" tick={{ fontSize: 10.5, fill: '#9497a8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9497a8' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="online" fill="#3d7be0" radius={[4, 4, 0, 0]} barSize={10} />
              <Bar dataKey="offline" fill="#3ddc97" radius={[4, 4, 0, 0]} barSize={10} />
            </BarChart>
          </ResponsiveContainer>
          <div className="legend">
            <span className="legend-item"><i style={{ background: '#3d7be0' }} />Online Sales</span>
            <span className="legend-item"><i style={{ background: '#3ddc97' }} />Offline Sales</span>
          </div>
        </ChartCard>

        <ChartCard title="Customer Satisfaction" className="satisfaction-card">
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={satisfactionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="satFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3ddc97" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#3ddc97" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip />
              <Area type="monotone" dataKey="lastMonth" stroke="#3d7be0" fill="none" strokeWidth={2} dot={{ r: 3, fill: '#3d7be0' }} />
              <Area type="monotone" dataKey="thisMonth" stroke="#3ddc97" fill="url(#satFill)" strokeWidth={2} dot={{ r: 3, fill: '#3ddc97' }} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="satisfaction-footer">
            <div className="satisfaction-item">
              <span className="legend-item"><i style={{ background: '#3d7be0' }} />Last Month</span>
              <p className="satisfaction-value">$3,004</p>
            </div>
            <div className="satisfaction-item">
              <span className="legend-item"><i style={{ background: '#3ddc97' }} />This Month</span>
              <p className="satisfaction-value">$4,504</p>
            </div>
          </div>
        </ChartCard>

        <ChartCard title="Target vs Reality" className="target-card">
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={targetData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }} barGap={2}>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9497a8' }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip />
              <Bar dataKey="reality" fill="#3ddc97" radius={[3, 3, 0, 0]} barSize={7} />
              <Bar dataKey="target" fill="#f7c948" radius={[3, 3, 0, 0]} barSize={7} />
            </BarChart>
          </ResponsiveContainer>
          <div className="target-footer">
            <div className="target-item">
              <div style={{display:"flex",flexDirection:"column"}}>
              <span className="legend-item"><i style={{ background: '#3ddc97' }} />Reality Sales</span>
              <span className="target-sub">Global</span>
              </div>
              <p className="target-value">8.823</p>
            </div>
            <div className="target-item">
               <div style={{display:"flex",flexDirection:"column"}}>
              <span className="legend-item"><i style={{ background: '#f7c948' }} />Target Sales</span>
              <span className="target-sub">Commerce</span>
              </div>
              <p className="target-value target-value--orange">12.122</p>
            </div>
          </div>
        </ChartCard>
      </section>

      <section className="dashboard-grid dashboard-grid--bottom">
        <ChartCard title="Top Products" className="products-card">
          <div className="products-list">
            <div className="product-header">
  <span>No.</span>
  <span>Name</span>
  <span>Popularity</span>
  <span>Sales</span>
</div>
            {topProducts.map((p) => (
              <div className="product-row" key={p.rank}>
                <span className="product-rank">{p.rank}</span>
                <span className="product-name">{p.name}</span>
                <div className="product-bar-track">
                  <div className="product-bar-fill" style={{ width: `${p.popularity}%`,background:`${p.color}` }} />
                </div>
                <span className="product-sales" style={{color:`${p.color}`,background:`${p.background}`, border:`1px solid ${p.color}`}}>{p.sales}</span>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard title="Sales Mapping by Country" className="map-card">
          <div className="world-map">
            <img src={map} alt='world-map' style={{width:"100%"}}/>
            {/* <svg viewBox="0 0 400 200" width="100%" height="160" className="world-map-svg">
             
              <path
                d="M35 45 C50 30 75 28 95 38 C110 45 115 60 108 72 C118 80 115 95 100 98 C90 100 78 95 70 88 C55 92 42 85 38 72 C28 68 25 55 35 45 Z"
                fill="#d7dbe6"
              />
              
              <path
                d="M95 105 C108 100 122 108 125 122 C130 138 122 158 112 172 C105 182 92 178 88 165 C82 150 85 132 90 118 C88 112 90 108 95 105 Z"
                fill="#d7dbe6"
              />
              
              <path
                d="M182 40 C195 32 212 33 222 42 C228 48 226 56 218 60 C222 66 216 72 208 70 C198 74 188 68 185 58 C178 54 176 46 182 40 Z"
                fill="#d7dbe6"
              />
             
              <path
                d="M190 78 C205 72 222 78 228 95 C234 112 230 132 218 148 C210 160 196 158 190 145 C180 132 178 112 182 96 C180 88 184 82 190 78 Z"
                fill="#d7dbe6"
              />
              
              <path
                d="M230 35 C255 25 290 28 315 42 C332 52 335 68 322 76 C328 86 318 96 305 92 C295 100 278 98 268 88 C252 90 238 82 232 68 C222 62 222 46 230 35 Z"
                fill="#d7dbe6"
              />
              
              <path
                d="M300 140 C315 134 332 138 338 150 C342 160 334 170 320 170 C308 172 296 165 296 155 C294 148 296 143 300 140 Z"
                fill="#d7dbe6"
              />
            </svg>
            {countries.map((c) => (
              <span
                key={c.name}
                className="map-dot"
                style={{ top: c.top, left: c.left, background: c.color }}
                title={c.name}
              />
            ))}  */}
          </div>
        </ChartCard>

        <ChartCard title="Volume vs Service Level" className="volume-card">
         {/*  <ResponsiveContainer width="100%" height={190}>
            <BarChart data={volumeData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }} barGap={3} barCategoryGap="28%">
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9497a8' }} axisLine={false} tickLine={false} />
              <YAxis hide domain={[0, 110]} />
              <Tooltip />
              <Bar dataKey="volume" fill="#3d7be0" radius={[5, 5, 0, 0]} barSize={11} />
              <Bar dataKey="service" fill="#3ddc97" radius={[5, 5, 0, 0]} barSize={11} />
            </BarChart>
          </ResponsiveContainer> */}
          <ResponsiveContainer width="100%" height={190}>
  <BarChart
    data={volumeData}
    margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
    barCategoryGap="45%"
  >
    <XAxis
      dataKey="day"
      tick={{ fontSize: 11, fill: "#9497a8" }}
      axisLine={false}
      tickLine={false}
    />

    <YAxis hide />

    <Tooltip />

   
    <Bar
      dataKey="service"
      stackId="a"
      fill="#3ddc97"
      radius={[0, 0, 5, 5]}
      barSize={18}
    />

    {/* Blue above green */}
    <Bar
      dataKey="volume"
      stackId="a"
      fill="#3d7be0"
      radius={[5, 5, 0, 0]}
      barSize={18}
    />
  </BarChart>
</ResponsiveContainer>
          <div className="satisfaction-footer">
            <div className="satisfaction-item">
              <span className="legend-item"><i style={{ background: '#3d7be0' }} />Volume</span>
              <p className="satisfaction-value">1,135</p>
            </div>
            <div className="satisfaction-item">
              <span className="legend-item"><i style={{ background: '#3ddc97' }} />Services</span>
              <p className="satisfaction-value">635</p>
            </div>
          </div>
        </ChartCard>
      </section>
    </main>
  )
}
