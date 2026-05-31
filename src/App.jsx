import { useState, useEffect } from "react";
import {
  Wifi, Home, BookOpen, Package, User, Bell, MapPin, ChevronRight,
  Search, Shield, Smartphone, Globe, MessageSquare, Map, Headphones,
  Gift, GraduationCap, Building2, ArrowLeft, AlertTriangle, Users,
  Heart, Share2, CheckCircle, Zap, TrendingUp, Star, X, Menu
} from "lucide-react";

const PURPLE = {
  50: "#f3f0ff",
  100: "#ede9fe",
  200: "#ddd6fe",
  300: "#c4b5fd",
  400: "#a78bfa",
  500: "#8b5cf6",
  600: "#7c3aed",
  700: "#6d28d9",
  800: "#5b21b6",
  900: "#4c1d95",
};

// --- SCREEN COMPONENTS ---

function OnboardingScreen({ onGetStarted }) {
  const [slide, setSlide] = useState(0);
  const slides = [
    {
      icon: <Wifi size={80} strokeWidth={1.5} style={{ color: PURPLE[600] }} />,
      title: "Bridging the Digital Divide",
      sub: "Equal access to internet and technology for everyone, everywhere.",
    },
    {
      icon: <Globe size={80} strokeWidth={1.5} style={{ color: PURPLE[600] }} />,
      title: "Find Resources Near You",
      sub: "Locate free Wi-Fi, device programs, and digital literacy workshops in your area.",
    },
    {
      icon: <GraduationCap size={80} strokeWidth={1.5} style={{ color: PURPLE[600] }} />,
      title: "Learn Essential Skills",
      sub: "Build digital confidence with step-by-step guides made for everyone.",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#f8f6ff", padding: "0" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem 1rem" }}>
        <div style={{ width: 140, height: 140, background: PURPLE[100], borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2rem" }}>
          {slides[slide].icon}
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: PURPLE[900], textAlign: "center", marginBottom: 12, lineHeight: 1.25 }}>{slides[slide].title}</h1>
        <p style={{ fontSize: 14, color: "#6b7280", textAlign: "center", lineHeight: 1.6 }}>{slides[slide].sub}</p>
      </div>

      <div style={{ padding: "1rem 1.5rem 2rem" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 24 }}>
          {slides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? 20 : 8, height: 8, borderRadius: 4, background: i === slide ? PURPLE[600] : PURPLE[200], border: "none", cursor: "pointer", transition: "all 0.2s", padding: 0 }} />
          ))}
        </div>
        {slide < 2 ? (
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={onGetStarted} style={{ flex: 1, padding: "14px", background: "transparent", border: `1.5px solid ${PURPLE[300]}`, borderRadius: 12, color: PURPLE[600], fontWeight: 600, fontSize: 15, cursor: "pointer" }}>Skip</button>
            <button onClick={() => setSlide(s => s + 1)} style={{ flex: 2, padding: "14px", background: PURPLE[600], border: "none", borderRadius: 12, color: "white", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>Next →</button>
          </div>
        ) : (
          <button onClick={onGetStarted} style={{ width: "100%", padding: "16px", background: PURPLE[600], border: "none", borderRadius: 12, color: "white", fontWeight: 700, fontSize: 16, cursor: "pointer", boxShadow: `0 4px 16px ${PURPLE[300]}` }}>Get Started</button>
        )}
      </div>
    </div>
  );
}

function HomeScreen({ onNavigate }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#f8f6ff", overflowY: "auto" }}>
      {/* Header */}
      <div style={{ background: PURPLE[600], padding: "1.25rem 1.25rem 1.5rem", borderRadius: "0 0 20px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <MapPin size={14} color="rgba(255,255,255,0.8)" />
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>Your Location</span>
            </div>
            <p style={{ fontSize: 20, fontWeight: 700, color: "white", margin: 0 }}>Welcome! 👋</p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", margin: "2px 0 0" }}>Let's bridge the digital divide</p>
          </div>
          <button style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 10, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Bell size={18} color="white" />
          </button>
        </div>
      </div>

      <div style={{ padding: "1rem 1.25rem", display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Internet Access Map Card */}
        <div style={{ background: "white", borderRadius: 16, padding: "1rem", border: `1px solid ${PURPLE[100]}`, boxShadow: "0 2px 8px rgba(109,40,217,0.06)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ fontWeight: 600, color: PURPLE[900], fontSize: 14, margin: 0 }}>Internet Access Map</p>
              <p style={{ fontSize: 12, color: "#6b7280", margin: "2px 0 0" }}>Check internet availability in your area</p>
            </div>
            <div style={{ width: 48, height: 48, background: PURPLE[50], borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Map size={22} color={PURPLE[600]} />
            </div>
          </div>
          <button onClick={() => onNavigate("resources")} style={{ marginTop: 12, padding: "8px 16px", background: PURPLE[600], border: "none", borderRadius: 8, color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>View Map</button>
        </div>

        {/* Quick Actions */}
        <div>
          <p style={{ fontWeight: 700, color: PURPLE[900], fontSize: 15, margin: "0 0 10px" }}>Quick Actions</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { icon: <Wifi size={20} color={PURPLE[600]} />, label: "Find Free Wi-Fi", screen: "resources" },
              { icon: <Smartphone size={20} color={PURPLE[600]} />, label: "Device Support", screen: "resources" },
              { icon: <BookOpen size={20} color={PURPLE[600]} />, label: "Learn Digital Skills", screen: "learn" },
              { icon: <AlertTriangle size={20} color="#f59e0b" />, label: "Report an Issue", screen: "profile" },
            ].map(({ icon, label, screen }) => (
              <button key={label} onClick={() => onNavigate(screen)} style={{ background: "white", border: `1px solid ${PURPLE[100]}`, borderRadius: 14, padding: "14px 12px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, cursor: "pointer", boxShadow: "0 1px 4px rgba(109,40,217,0.05)" }}>
                <div style={{ width: 40, height: 40, background: PURPLE[50], borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
                <span style={{ fontSize: 12, fontWeight: 600, color: PURPLE[800], textAlign: "center" }}>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Did You Know */}
        <div style={{ background: `linear-gradient(135deg, ${PURPLE[700]}, ${PURPLE[500]})`, borderRadius: 16, padding: "1rem 1.25rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, margin: "0 0 6px" }}>Did You Know?</p>
              <p style={{ fontSize: 13, color: "white", margin: 0, lineHeight: 1.5 }}>Over <strong>2.6 billion people</strong> worldwide still lack internet access.</p>
              <button onClick={() => onNavigate("impact")} style={{ marginTop: 10, fontSize: 12, color: PURPLE[200], background: "none", border: "none", cursor: "pointer", padding: 0, fontWeight: 600 }}>See our impact →</button>
            </div>
            <Globe size={40} color="rgba(255,255,255,0.25)" />
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          {[
            { val: "12.4K+", label: "Connected" },
            { val: "320+", label: "Communities" },
            { val: "5.8K+", label: "Devices" },
          ].map(({ val, label }) => (
            <div key={label} style={{ background: "white", borderRadius: 12, padding: "12px 8px", textAlign: "center", border: `1px solid ${PURPLE[100]}` }}>
              <p style={{ fontSize: 16, fontWeight: 700, color: PURPLE[700], margin: 0 }}>{val}</p>
              <p style={{ fontSize: 11, color: "#9ca3af", margin: "2px 0 0" }}>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const COURSES = [
  { icon: <Globe size={20} />, title: "Basic Internet Skills", desc: "Browse, search and stay safe online", progress: 60, color: "#7c3aed" },
  { icon: <Smartphone size={20} />, title: "Using Smartphones", desc: "Learn to use apps, settings and more", progress: 40, color: "#8b5cf6" },
  { icon: <Shield size={20} />, title: "Online Safety", desc: "Stay safe and protect your privacy", progress: 75, color: "#6d28d9" },
  { icon: <MessageSquare size={20} />, title: "Digital Communication", desc: "Email, video calls & messaging basics", progress: 20, color: "#a78bfa" },
  { icon: <Zap size={20} />, title: "Job Skills Online", desc: "Build a resume and apply for jobs online", progress: 0, color: "#5b21b6" },
];

function LearnScreen() {
  const [progresses, setProgresses] = useState(COURSES.map(c => c.progress));

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#f8f6ff" }}>
      <div style={{ background: PURPLE[600], padding: "1.25rem 1.25rem 1.5rem" }}>
        <p style={{ fontSize: 18, fontWeight: 700, color: "white", margin: 0 }}>Learning Hub</p>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "1rem 1.25rem" }}>
        <div style={{ background: "white", borderRadius: 14, padding: "1rem", marginBottom: 16, border: `1px solid ${PURPLE[100]}` }}>
          <p style={{ fontWeight: 700, color: PURPLE[900], fontSize: 15, margin: 0 }}>Improve Your Digital Skills</p>
          <p style={{ fontSize: 12, color: "#6b7280", margin: "4px 0 0" }}>Learn essential skills for the digital world</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {COURSES.map((course, i) => (
            <div key={course.title} style={{ background: "white", borderRadius: 14, padding: "1rem", border: `1px solid ${PURPLE[100]}`, boxShadow: "0 1px 4px rgba(109,40,217,0.05)" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: PURPLE[50], display: "flex", alignItems: "center", justifyContent: "center", color: course.color, flexShrink: 0 }}>
                  {course.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: 14, color: PURPLE[900], margin: 0 }}>{course.title}</p>
                  <p style={{ fontSize: 12, color: "#6b7280", margin: "2px 0 8px" }}>{course.desc}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ flex: 1, height: 6, background: PURPLE[100], borderRadius: 4 }}>
                      <div style={{ width: `${progresses[i]}%`, height: "100%", background: course.color, borderRadius: 4, transition: "width 0.4s" }} />
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, color: PURPLE[600], minWidth: 28 }}>{progresses[i]}%</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setProgresses(prev => prev.map((p, idx) => idx === i ? Math.min(100, p + 10) : p))}
                style={{ marginTop: 10, width: "100%", padding: "8px", background: progresses[i] === 100 ? PURPLE[100] : PURPLE[600], border: "none", borderRadius: 8, color: progresses[i] === 100 ? PURPLE[600] : "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}
              >
                {progresses[i] === 0 ? "Start Course" : progresses[i] === 100 ? "✓ Completed" : "Continue (+10%)"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const RESOURCES_DATA = [
  { icon: <Building2 size={20} />, title: "Community Internet Center", desc: "Free internet access", dist: "0.8 km away", status: "Open", color: PURPLE[600] },
  { icon: <Gift size={20} />, title: "Device Donation Programs", desc: "Get low-cost or free devices", dist: "1.2 km away", status: "Open", color: "#10b981" },
  { icon: <GraduationCap size={20} />, title: "Digital Literacy Workshops", desc: "Free training and support", dist: "1.5 km away", status: "Open", color: "#f59e0b" },
  { icon: <Headphones size={20} />, title: "Tech Support Helpline", desc: "Get help with your devices", dist: "Call: 1800-123-4567", status: "Open", color: "#8b5cf6" },
  { icon: <Wifi size={20} />, title: "Free Wi-Fi Hotspot", desc: "Public internet access point", dist: "0.3 km away", status: "Open", color: "#3b82f6" },
  { icon: <Users size={20} />, title: "Community Tech Club", desc: "Weekly peer learning sessions", dist: "2.1 km away", status: "Closed", color: "#ef4444" },
];

function ResourcesScreen() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Internet", "Devices", "Training", "Support"];

  const filtered = RESOURCES_DATA.filter(r =>
    (filter === "All" ||
      (filter === "Internet" && r.title.toLowerCase().includes("internet")) ||
      (filter === "Devices" && r.title.toLowerCase().includes("device")) ||
      (filter === "Training" && (r.title.toLowerCase().includes("workshop") || r.title.toLowerCase().includes("club"))) ||
      (filter === "Support" && (r.title.toLowerCase().includes("support") || r.title.toLowerCase().includes("helpline")))
    ) &&
    (query === "" || r.title.toLowerCase().includes(query.toLowerCase()) || r.desc.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#f8f6ff" }}>
      <div style={{ background: PURPLE[600], padding: "1.25rem 1.25rem 1rem" }}>
        <p style={{ fontSize: 18, fontWeight: 700, color: "white", margin: "0 0 12px" }}>Resources</p>
        <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 10, display: "flex", alignItems: "center", gap: 8, padding: "8px 12px" }}>
          <Search size={16} color="rgba(255,255,255,0.8)" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search resources..."
            style={{ background: "none", border: "none", outline: "none", color: "white", fontSize: 14, flex: 1 }}
          />
          {query && <button onClick={() => setQuery("")} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.8)", padding: 0 }}><X size={14} /></button>}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, padding: "12px 1.25rem 8px", overflowX: "auto" }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ flexShrink: 0, padding: "6px 14px", background: filter === f ? PURPLE[600] : "white", border: `1px solid ${filter === f ? PURPLE[600] : PURPLE[200]}`, borderRadius: 20, fontSize: 12, fontWeight: 600, color: filter === f ? "white" : PURPLE[600], cursor: "pointer" }}>
            {f}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "4px 1.25rem 1rem" }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "3rem 1rem", color: "#9ca3af" }}>
            <Search size={36} color={PURPLE[200]} style={{ marginBottom: 12 }} />
            <p style={{ margin: 0, fontSize: 14 }}>No resources found for "{query}"</p>
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map(r => (
            <div key={r.title} style={{ background: "white", borderRadius: 14, padding: "1rem", border: `1px solid ${PURPLE[100]}`, display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: `${r.color}18`, display: "flex", alignItems: "center", justifyContent: "center", color: r.color, flexShrink: 0 }}>
                {r.icon}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, fontSize: 13, color: PURPLE[900], margin: 0 }}>{r.title}</p>
                <p style={{ fontSize: 12, color: "#6b7280", margin: "2px 0 4px" }}>{r.desc}</p>
                <p style={{ fontSize: 11, color: "#9ca3af", margin: 0 }}>{r.dist}</p>
              </div>
              <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: r.status === "Open" ? "#dcfce7" : "#fee2e2", color: r.status === "Open" ? "#16a34a" : "#dc2626", flexShrink: 0 }}>
                {r.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ImpactScreen() {
  const stats = [
    { icon: <Users size={22} color={PURPLE[600]} />, label: "People Connected", value: "12,450+", color: PURPLE[50] },
    { icon: <Wifi size={22} color="#10b981" />, label: "Communities Reached", value: "320+", color: "#f0fdf4" },
    { icon: <Smartphone size={22} color="#f59e0b" />, label: "Devices Distributed", value: "5,800+", color: "#fffbeb" },
    { icon: <Heart size={22} color="#ef4444" />, label: "Lives Impacted", value: "Countless", color: "#fef2f2" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#f8f6ff" }}>
      <div style={{ background: PURPLE[600], padding: "1.25rem" }}>
        <p style={{ fontSize: 18, fontWeight: 700, color: "white", margin: 0 }}>Our Impact</p>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "1rem 1.25rem" }}>
        {/* Hero */}
        <div style={{ background: `linear-gradient(135deg, ${PURPLE[700]}, ${PURPLE[500]})`, borderRadius: 16, padding: "1.5rem", marginBottom: 16, textAlign: "center" }}>
          <Star size={32} color="rgba(255,255,255,0.4)" style={{ marginBottom: 8 }} />
          <p style={{ fontSize: 20, fontWeight: 700, color: "white", margin: "0 0 6px", lineHeight: 1.2 }}>Together, We Can Bridge the Gap</p>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", margin: 0 }}>Small actions create big change.</p>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
          {stats.map(({ icon, label, value, color }) => (
            <div key={label} style={{ background: color, borderRadius: 14, padding: "1rem", border: `1px solid ${PURPLE[100]}` }}>
              <div style={{ marginBottom: 8 }}>{icon}</div>
              <p style={{ fontSize: 11, color: "#6b7280", margin: "0 0 4px" }}>{label}</p>
              <p style={{ fontSize: 18, fontWeight: 700, color: PURPLE[800], margin: 0 }}>{value}</p>
            </div>
          ))}
        </div>

        {/* Progress bar visual */}
        <div style={{ background: "white", borderRadius: 14, padding: "1rem", border: `1px solid ${PURPLE[100]}`, marginBottom: 16 }}>
          <p style={{ fontWeight: 700, fontSize: 14, color: PURPLE[900], margin: "0 0 12px" }}>2026 Goal Progress</p>
          {[
            { label: "People Connected", target: 20000, current: 12450, color: PURPLE[600] },
            { label: "Communities", target: 500, current: 320, color: "#10b981" },
            { label: "Devices", target: 10000, current: 5800, color: "#f59e0b" },
          ].map(({ label, target, current, color }) => (
            <div key={label} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: "#6b7280" }}>{label}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color }}>{Math.round(current / target * 100)}%</span>
              </div>
              <div style={{ height: 8, background: PURPLE[50], borderRadius: 4 }}>
                <div style={{ width: `${Math.round(current / target * 100)}%`, height: "100%", background: color, borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ background: "white", borderRadius: 14, padding: "1rem", border: `1px solid ${PURPLE[100]}`, marginBottom: 12 }}>
          <button style={{ width: "100%", padding: "14px", background: PURPLE[600], border: "none", borderRadius: 10, color: "white", fontWeight: 700, fontSize: 15, cursor: "pointer", marginBottom: 12 }}>
            Get Involved
          </button>
          <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
            {["Share", "Volunteer", "Donate"].map(action => (
              <button key={action} style={{ background: "none", border: "none", cursor: "pointer", color: PURPLE[600], fontWeight: 600, fontSize: 13 }}>{action}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileScreen() {
  const [notifications, setNotifications] = useState(true);
  const [location, setLocation] = useState(true);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#f8f6ff" }}>
      <div style={{ background: PURPLE[600], padding: "1.25rem 1.25rem 2rem" }}>
        <p style={{ fontSize: 18, fontWeight: 700, color: "white", margin: "0 0 1rem" }}>Profile</p>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, color: "white" }}>A</div>
          <div>
            <p style={{ fontWeight: 700, color: "white", fontSize: 16, margin: 0 }}>Anonymous User</p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", margin: "2px 0 0" }}>Member since 2025</p>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "1rem 1.25rem" }}>
        <div style={{ background: "white", borderRadius: 14, border: `1px solid ${PURPLE[100]}`, marginBottom: 12, overflow: "hidden" }}>
          {[
            { label: "Courses Completed", value: "3 of 5", icon: <BookOpen size={16} color={PURPLE[600]} /> },
            { label: "Resources Found", value: "12", icon: <MapPin size={16} color={PURPLE[600]} /> },
            { label: "Volunteer Hours", value: "0", icon: <Heart size={16} color={PURPLE[600]} /> },
          ].map(({ label, value, icon }, i, arr) => (
            <div key={label} style={{ display: "flex", alignItems: "center", padding: "14px 16px", borderBottom: i < arr.length - 1 ? `1px solid ${PURPLE[50]}` : "none" }}>
              <div style={{ width: 32, height: 32, background: PURPLE[50], borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", marginRight: 12 }}>{icon}</div>
              <span style={{ flex: 1, fontSize: 14, color: PURPLE[900] }}>{label}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: PURPLE[600] }}>{value}</span>
            </div>
          ))}
        </div>

        <p style={{ fontSize: 13, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 0.5, margin: "0 0 8px" }}>Settings</p>
        <div style={{ background: "white", borderRadius: 14, border: `1px solid ${PURPLE[100]}`, overflow: "hidden", marginBottom: 12 }}>
          {[
            { label: "Push Notifications", state: notifications, toggle: () => setNotifications(n => !n) },
            { label: "Location Services", state: location, toggle: () => setLocation(l => !l) },
          ].map(({ label, state, toggle }, i) => (
            <div key={label} style={{ display: "flex", alignItems: "center", padding: "14px 16px", borderBottom: i === 0 ? `1px solid ${PURPLE[50]}` : "none" }}>
              <span style={{ flex: 1, fontSize: 14, color: PURPLE[900] }}>{label}</span>
              <button onClick={toggle} style={{ width: 44, height: 24, borderRadius: 12, background: state ? PURPLE[600] : "#d1d5db", border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s" }}>
                <div style={{ width: 18, height: 18, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: state ? 22 : 3, transition: "left 0.2s" }} />
              </button>
            </div>
          ))}
        </div>

        <div style={{ background: "white", borderRadius: 14, border: `1px solid ${PURPLE[100]}`, overflow: "hidden" }}>
          {["Help & Support", "Privacy Policy", "About Us", "Report an Issue"].map((item, i, arr) => (
            <button key={item} style={{ width: "100%", display: "flex", alignItems: "center", padding: "14px 16px", borderBottom: i < arr.length - 1 ? `1px solid ${PURPLE[50]}` : "none", background: "none", border: `1px solid transparent`, cursor: "pointer", textAlign: "left" }}>
              <span style={{ flex: 1, fontSize: 14, color: PURPLE[900] }}>{item}</span>
              <ChevronRight size={16} color="#9ca3af" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- MAIN APP ---
export default function App() {
  const [screen, setScreen] = useState("onboarding");

  const navItems = [
    { id: "home", label: "Home", icon: <Home size={20} /> },
    { id: "learn", label: "Learn", icon: <BookOpen size={20} /> },
    { id: "resources", label: "Resources", icon: <Package size={20} /> },
    { id: "impact", label: "Impact", icon: <TrendingUp size={20} /> },
    { id: "profile", label: "Profile", icon: <User size={20} /> },
  ];

  const showNav = screen !== "onboarding";

  return (
    <div style={{ minHeight: "100vh", background: "#e8e0f5", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1rem", fontFamily: "'Nunito', 'Segoe UI', system-ui, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet" />

      {/* Phone frame */}
      <div style={{ width: 375, background: "#1a1a2e", borderRadius: 44, padding: "14px 8px", boxShadow: "0 32px 80px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.05), inset 0 0 0 2px rgba(255,255,255,0.04)" }}>
        {/* Notch */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
          <div style={{ width: 120, height: 28, background: "#1a1a2e", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#2a2a3e" }} />
            <div style={{ width: 60, height: 6, background: "#2a2a3e", borderRadius: 3 }} />
          </div>
        </div>

        {/* Status bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 20px 8px", fontSize: 11, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>
          <span>9:41</span>
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            <Wifi size={12} />
            <span>●●●</span>
          </div>
        </div>

        {/* Screen */}
        <div style={{ background: "#f8f6ff", borderRadius: 28, overflow: "hidden", height: 680, display: "flex", flexDirection: "column" }}>
          {/* Content */}
          <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {screen === "onboarding" && <OnboardingScreen onGetStarted={() => setScreen("home")} />}
            {screen === "home" && <HomeScreen onNavigate={setScreen} />}
            {screen === "learn" && <LearnScreen />}
            {screen === "resources" && <ResourcesScreen />}
            {screen === "impact" && <ImpactScreen />}
            {screen === "profile" && <ProfileScreen />}
          </div>

          {/* Bottom Nav */}
          {showNav && (
            <div style={{ background: "white", borderTop: `1px solid ${PURPLE[100]}`, display: "flex", padding: "8px 4px 12px" }}>
              {navItems.map(({ id, label, icon }) => (
                <button
                  key={id}
                  onClick={() => setScreen(id)}
                  style={{
                    flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                    background: "none", border: "none", cursor: "pointer",
                    color: screen === id ? PURPLE[600] : "#9ca3af",
                    padding: "4px 0",
                  }}
                >
                  <div style={{ position: "relative" }}>
                    {icon}
                    {screen === id && (
                      <div style={{ position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)", width: 4, height: 4, borderRadius: "50%", background: PURPLE[600] }} />
                    )}
                  </div>
                  <span style={{ fontSize: 10, fontWeight: screen === id ? 700 : 500 }}>{label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Home indicator */}
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 10 }}>
          <div style={{ width: 100, height: 4, background: "rgba(255,255,255,0.3)", borderRadius: 2 }} />
        </div>
      </div>
    </div>
  );
}
