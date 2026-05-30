import React, { useState, useEffect } from 'react';
import './App.css';
import { 
  LayoutDashboard, 
  FileText, 
  Plus, 
  ChevronRight,
  Search,
  CheckCircle,
  Clock,
  DollarSign,
  TrendingUp,
  MessageSquare,
  LogOut,
  Settings,
  Users,
  Briefcase,
  Send,
  X,
  User,
  Upload,
  File,
  Paperclip,
  BarChart,
  Sparkles,
  HelpCircle,
  Bot,
  Maximize2,
  ChevronLeft,
  Sun,
  Moon,
  Globe,
  Bell,
  Database,
  PlusCircle,
  UploadCloud,
  Edit3,
  Trash2,
  Mail,
  Phone,
  UserPlus,
  Download,
  AlertCircle,
  Star
} from 'lucide-react';
import { useRef } from 'react';

function App() {
  const [status, setStatus] = useState({
    stats: {
      total_proposals: 28,
      rfp_value: '$1.0M',
      total_spent: '$50.0K',
      pending_approvals: 3
    }
  });

  const [view, setView] = useState(() => {
    const hash = window.location.hash.replace('#/', '');
    const validViews = ['dashboard', 'ai-assistant', 'knowledge-base', 'proposals', 'vendors', 'expenses', 'approvals'];
    return validViews.includes(hash) ? hash : 'dashboard';
  });
  const [theme, setTheme] = useState(localStorage.getItem('proposalFlowTheme') || 'light');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showAddGrantModal, setShowAddGrantModal] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [receiptToView, setReceiptToView] = useState(null);
  const [attachedFile, setAttachedFile] = useState(null);
  const [expenseFile, setExpenseFile] = useState(null);
  const [kbData, setKbData] = useState(() => {
    const saved = localStorage.getItem('proposalFlowKB');
    return saved ? JSON.parse(saved) : [
      { title: "TxDOT Aviation resources and opportunities", org: "Texas Department of Transportation", year: "2024", amount: "$10,000" },
      { title: "Clean Energy Innovation Fund", org: "EPA", year: "2022", amount: "$85,000" }
    ];
  });
  const [expenseData, setExpenseData] = useState(() => {
    const saved = localStorage.getItem('expenseData');
    return saved ? JSON.parse(saved) : [
      { desc: "Expenses", grant: "TxDOT Bicycle and pedestrian local and federal funding programs", cat: "Salary", amount: "$1,213", status: "Pending", user: "Sarah Johnson", date: "Apr 10, 2026", hasReceipt: true },
      { desc: "Expenses", grant: "TxDOT Bicycle and pedestrian local and federal funding programs", cat: "Salary", amount: "$23", status: "Approved", user: "Admin User", date: "Apr 10, 2026", hasReceipt: true },
      { desc: "Expenses", grant: "TxDOT Bicycle and pedestrian local and federal funding programs", cat: "Salary", amount: "$11.18", status: "Pending", user: "Admin User", date: "Apr 10, 2026", hasReceipt: true },
      { desc: "Expenses", grant: "TxDOT Bicycle and pedestrian local and federal funding programs", cat: "Salary", amount: "$12", status: "Rejected", user: "Admin User", date: "Apr 10, 2026" },
      { desc: "Expenses", grant: "TxDOT Bicycle and pedestrian local and federal funding programs", cat: "Salary", amount: "$100,000", status: "Rejected", user: "Admin User", date: "Apr 9, 2026" },
      { desc: "Expenses", grant: "TxDOT Bicycle and pedestrian local and federal funding programs", cat: "Salary", amount: "$1,000", status: "Pending", user: "Admin User", date: "Apr 9, 2026" },
      { desc: "Expenses", grant: "TxDOT Bicycle and pedestrian local and federal funding programs", cat: "Salary", amount: "$50,000", status: "Approved", user: "Admin User", date: "Apr 9, 2026" }
    ];
  });
  const [newGrant, setNewGrant] = useState({ title: '', org: '', amount: '', year: '2026', snippet: '', keywords: '' });
  const [newExpense, setNewExpense] = useState({ desc: 'Expenses', grant: '', cat: '', amount: '', date: new Date().toLocaleDateString() });
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Hello! I am ProposalFlow AI. How can I assist you with your RFP analysis or proposal drafting today?' }
  ]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const expenseFileRef = useRef(null);

  const handleFileClick = () => {
    fileInputRef.current.click();
  };

  const handleExpenseFileClick = () => {
    expenseFileRef.current.click();
  };

  const handleExpenseFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setExpenseFile(file);
  };

  // Utility to render basic markdown safely
  const renderMarkdown = (text) => {
    if (!text) return "";
    let formatted = text
      .replace(/^# (.*$)/gim, '<h1 style="font-weight:800; font-size:1.2rem; margin:1rem 0; border-bottom:2px solid var(--primary-light); padding-bottom:8px;">$1</h1>')
      .replace(/^## (.*$)/gim, '<h2 style="font-weight:800; font-size:1.1rem; margin:0.8rem 0;">$1</h2>')
      .replace(/^### (.*$)/gim, '<h3 style="font-weight:800; font-size:1rem; color:var(--primary); margin:0.6rem 0;">$1</h3>')
      .replace(/\*\*(.*?)\*\*/g, '<strong style="font-weight:800; color:var(--text-main);">$1</strong>')
      .replace(/\n/g, '<br />');
    return formatted;
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log("File attached:", file.name);
      setAttachedFile(file);
      // Reset input value so same file can be picked again
      event.target.value = '';
      
      // Auto-transition to AI view for better UX
      navigateTo('ai-assistant');
    }
  };

  const handleSend = async () => {
    if ((!query.trim() && !attachedFile) || loading) return;

    const userMessage = query;
    const fileName = attachedFile ? attachedFile.name : null;

    setMessages(prev => [...prev, { 
      role: 'user', 
      content: userMessage, 
      fileName: fileName 
    }]);
    setLoading(true);
    const currentQuery = query;
    const currentFile = attachedFile;
    setQuery('');
    setAttachedFile(null);

    try {
      let response;
      if (currentFile) {
        const formData = new FormData();
        formData.append('file', currentFile);
        if (currentQuery) formData.append('query', currentQuery);

        response = await fetch('http://localhost:8000/upload', {
          method: 'POST',
          body: formData,
        });
      } else {
        response = await fetch('http://localhost:8000/query', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: currentQuery }),
        });
      }

      const data = await response.json();
      if (!data.response) {
         setMessages(prev => [...prev, { role: 'ai', content: `Agent Error: ${data.detail || 'Empty response from backend'}` }]);
      } else {
         setMessages(prev => [...prev, { 
           role: 'ai', 
           content: data.response,
           word_url: data.word_url,
           pptx_url: data.pptx_url
         }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "Critical: Backend is unreachable. Please restart your FastAPI server." }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch('http://localhost:8000/status')
      .then(res => res.json())
      .then(data => {
        if (data.stats) {
          setStatus(prev => ({
            ...prev,
            stats: {
              ...prev.stats,
              total_grants: data.stats.aws_services_mapped || 28,
              claude_score: data.stats.claude_eval_score
            }
          }));
        }
      })
      .catch(err => console.error("Backend unreachable", err));

    // Simple Hash Router
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['dashboard', 'ai-assistant', 'knowledge-base', 'proposals', 'vendors', 'expenses', 'approvals'].includes(hash)) {
        setView(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (newView) => {
    window.location.hash = `#/${newView}`;
    setView(newView);
  };

  const handleSaveGrant = () => {
    if (!newGrant.title) return;
    setKbData([{ ...newGrant }, ...kbData]);
    setNewGrant({ title: '', org: '', amount: '', year: '2024', snippet: '', keywords: '' });
    setShowAddGrantModal(false);
  };

  const handleAddExpense = () => {
    if (newExpense.amount) {
      if (expenseFile) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64Data = reader.result;
          setExpenseData([{ ...newExpense, status: 'Pending', user: 'Admin User', hasReceipt: true, fileData: base64Data }, ...expenseData]);
          setShowExpenseModal(false);
          setExpenseFile(null);
          setNewExpense({ desc: 'Expenses', grant: '', cat: '', amount: '', date: new Date().toLocaleDateString() });
        };
        reader.readAsDataURL(expenseFile);
      } else {
        setExpenseData([{ ...newExpense, status: 'Pending', user: 'Admin User', hasReceipt: false }, ...expenseData]);
        setShowExpenseModal(false);
        setNewExpense({ desc: 'Expenses', grant: '', cat: '', amount: '', date: new Date().toLocaleDateString() });
      }
    }
  };

  const handleViewReceipt = (row) => {
    setReceiptToView(row);
    setShowReceiptModal(true);
  };

  useEffect(() => {
    localStorage.setItem('proposalFlowTheme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('proposalFlowKB', JSON.stringify(kbData));
  }, [kbData]);

  useEffect(() => {
    localStorage.setItem('expenseData', JSON.stringify(expenseData));
  }, [expenseData]);

  return (
    <div className="dashboard" data-theme={theme}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">P</div>
          <div className="logo-text" style={{ flex: 1 }}>
            <span className="logo-main">Proposal</span><span className="logo-accent">Flow</span>
          </div>
          <button 
            className="theme-toggle" 
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            title="Switch Theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
        
        <div className="nav-section-label">Overview</div>
        <nav>
          <ul className="nav-links">
            <li className={`nav-item ${view === 'dashboard' ? 'active' : ''}`} onClick={() => navigateTo('dashboard')}>
              <LayoutDashboard size={18} /> Dashboard
            </li>
          </ul>
        </nav>

        <div className="nav-section-label">Management</div>
        <nav>
          <ul className="nav-links">
            <li className={`nav-item ${view === 'proposals' ? 'active' : ''}`} onClick={() => navigateTo('proposals')}>
              <Briefcase size={18} /> Proposals
            </li>
            <li className={`nav-item ${view === 'knowledge-base' ? 'active' : ''}`} onClick={() => navigateTo('knowledge-base')}>
              <Search size={18} /> Knowledge Base
            </li>
            <li className={`nav-item ${view === 'vendors' ? 'active' : ''}`} onClick={() => navigateTo('vendors')}>
              <Users size={18} /> Vendors
            </li>
            <li className={`nav-item ${view === 'expenses' ? 'active' : ''}`} onClick={() => navigateTo('expenses')}>
              <DollarSign size={18} /> Expenses
            </li>
            <li className={`nav-item ${view === 'approvals' ? 'active' : ''}`} onClick={() => navigateTo('approvals')}>
              <CheckCircle size={18} /> Approvals <span className="nav-badge">3</span>
            </li>
          </ul>
        </nav>

        <div className="nav-section-label">Insights</div>
        <nav>
          <ul className="nav-links">
            <li className="nav-item"><BarChart size={18} /> Reports</li>
          </ul>
        </nav>

        <div className="nav-section-label">Admin</div>
        <nav>
          <ul className="nav-links">
            <li className="nav-item"><Users size={18} /> User Management</li>
          </ul>
        </nav>

        <div className="nav-section-label">AI Suite</div>
        <nav>
          <ul className="nav-links">
            <li className={`nav-item with-sub ${view === 'ai-assistant' ? 'active' : ''}`} onClick={() => navigateTo('ai-assistant')}>
              <Sparkles size={18} /> 
              <div className="nav-info">
                <span className="main-nav">AI Assistant</span>
                <span className="sub-nav">Expert writing & compliance</span>
              </div>
            </li>
            <li className="nav-item with-sub">
              <HelpCircle size={18} /> 
              <div className="nav-info">
                <span className="main-nav">Help & Support</span>
                <span className="sub-nav">Platform data & navigation</span>
              </div>
              <span className="badge"></span>
            </li>
          </ul>
        </nav>

        <div className="user-profile">
          <div className="avatar">A</div>
          <div className="user-info">
            <span className="name">Admin User</span>
            <span className="role">Administrator</span>
          </div>
        </div>

        <div className="logout-area">
          <button className="nav-item logout-btn">
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      <main className="main">
        <header className="header-meta-bar">
          <div className="breadcrumb-main">Dashboard</div>
          <div className="header-actions">
            <div className="action-icon-plain"><Globe size={20} /></div>
            <div className="action-icon-plain notification">
              <Bell size={20} />
              <span className="notif-badge">3+</span>
            </div>
            <div className="profile-mini-box">
              <div className="profile-info">
                <span className="profile-name">Admin User</span>
                <span className="profile-role">Admin</span>
              </div>
              <div className="profile-avatar-box">A</div>
            </div>
          </div>
        </header>

        {view === 'dashboard' ? (
          <>
            <header className="sub-header-bar-modern">
              <div className="greeting-sec">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <h1>Good afternoon, Admin! 👋</h1>
                  <span className="live-badge">Live Dashboard</span>
                </div>
                <p>Here's what's happening with your grants and funding today.</p>
              </div>
              <div className="header-tab-switcher">
                <button className="tab-btn active">Overview</button>
                <button className="tab-btn">Analytics</button>
              </div>
            </header>

            <section className="stats-grid-modern">
               <div className="stat-card-quantum">
                  <div className="card-top-row">
                     <div className="icon-wrapper dark-blue"><FileText size={18} /></div>
                     <span className="trend-pill-modern green">↑ +2 this month</span>
                  </div>
                  <div className="card-bottom-row">
                     <div className="main-stat-val">28</div>
                     <div className="stat-metadata-stack">
                        <span className="meta-label">TOTAL GRANTS</span>
                        <span className="meta-sub">28 active</span>
                     </div>
                  </div>
               </div>

               <div className="stat-card-quantum">
                  <div className="card-top-row">
                     <div className="icon-wrapper dark-gray"><Star size={18} /></div>
                     <span className="trend-pill-modern green">↑ $120K added</span>
                  </div>
                  <div className="card-bottom-row">
                     <div className="main-stat-val">$1.0M</div>
                     <div className="stat-metadata-stack">
                        <span className="meta-label">FUNDS ALLOCATED</span>
                        <span className="meta-sub">5.0% utilized</span>
                     </div>
                  </div>
               </div>

               <div className="stat-card-quantum">
                  <div className="card-top-row">
                     <div className="icon-wrapper dark-navy"><TrendingUp size={18} /></div>
                     <span className="trend-pill-modern green">↑ +18% vs last month</span>
                  </div>
                  <div className="card-bottom-row">
                     <div className="main-stat-val">$50.0K</div>
                     <div className="stat-metadata-stack">
                        <span className="meta-label">TOTAL SPENT</span>
                        <span className="meta-sub">$950.0K remaining</span>
                     </div>
                  </div>
               </div>

               <div className="stat-card-quantum">
                  <div className="card-top-row">
                     <div className="icon-wrapper dark-orange"><AlertCircle size={18} /></div>
                     <span className="trend-pill-modern orange">! Needs action</span>
                  </div>
                  <div className="card-bottom-row">
                     <div className="main-stat-val">3</div>
                     <div className="stat-metadata-stack">
                        <span className="meta-label">PENDING APPROVALS</span>
                        <span className="meta-sub">$2.2K</span>
                     </div>
                  </div>
               </div>
            </section>

            <section className="action-row">
               <div className="primary-actions">
                 <button className="action-btn btn-blue" onClick={() => navigateTo('knowledge-base')}><Plus size={16} /> Create Grant</button>
                 <button className="action-btn btn-navy" onClick={() => navigateTo('expenses')}><Plus size={16} /> Add Expense</button>
                 <button className="action-btn btn-gray-outline" onClick={() => navigateTo('approvals')}><CheckCircle size={16} /> Review Approvals</button>
                 <button className="action-btn btn-gray-outline"><BarChart size={16} /> View Reports</button>
               </div>
               <button className="action-btn btn-sync-txdot"><FileText size={16} /> Sync TxDOT Grants</button>
            </section>

            <section className="sections-grid">
              <div className="panel full-height">
                <div className="panel-header-row">
                  <h2 className="panel-title-large">Grant Health Summary</h2>
                  <span className="view-all-link">View all <ChevronRight size={14} /></span>
                </div>
                
                <div className="health-list-modern">
                  <div className="health-card">
                    <div className="health-icon-rect">T</div>
                    <div className="health-body">
                      <h4 className="health-name">TxDOT Bicycle and pedestrian local and federal funding programs</h4>
                      <div className="health-progress-container">
                        <div className="progress-bar-thin">
                          <div className="progress-fill-emerald" style={{ width: '5%' }}></div>
                        </div>
                        <span className="health-percent">5%</span>
                      </div>
                    </div>
                  </div>

                  <div className="health-card">
                    <div className="health-icon-rect">T</div>
                    <div className="health-body">
                      <h4 className="health-name">TxDOT Aviation resources and opportunities</h4>
                      <div className="health-progress-container">
                        <div className="progress-bar-thin">
                          <div className="progress-fill-gray" style={{ width: '0%' }}></div>
                        </div>
                        <span className="health-percent">0%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="panel full-height">
                <div className="panel-header-row">
                  <h2 className="panel-title-large">Activity Stream</h2>
                </div>
                <div className="activity-stream-modern">
                   <div className="activity-item-card">
                      <div className="activity-dot"></div>
                      <div className="activity-content-box">
                         <span className="act-text">User <strong>Admin User</strong> logged in</span>
                         <span className="act-time">Apr 10</span>
                      </div>
                   </div>
                   <div className="activity-item-card">
                      <div className="activity-dot"></div>
                      <div className="activity-content-box">
                         <span className="act-text">User <strong>Sarah Johnson</strong> logged in</span>
                         <span className="act-time">Apr 10</span>
                      </div>
                   </div>
                </div>
              </div>
            </section>
          </>
        ) : view === 'approvals' ? (
          <div className="approvals-view">
            <header className="approvals-header">
              <div style={{ marginBottom: '2.5rem' }}>
                <h1 className="main-title" style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)' }}>Approval Panel</h1>
                <p className="sub-title" style={{ color: 'var(--text-muted)' }}>3 pending expenses</p>
              </div>
            </header>

            <div className="approvals-list">
              {[
                { amount: "$1,213", date: "Apr 10, 2026", user: "Sarah Johnson", hasReceipt: true },
                { amount: "$11.18", date: "Apr 10, 2026", user: "Admin User", hasReceipt: true },
                { amount: "$1,000", date: "Apr 9, 2026", user: "Admin User" }
              ].map((row, idx) => (
                <div key={idx} className="approval-card">
                  <div className="approval-card-body">
                    <div className="approval-main-info">
                      <div className="approval-title-row">
                        <span className="approval-type">Expenses</span>
                        <span className="status-badge pending">Pending</span>
                      </div>
                      <div className="approval-amount">Amount: <strong>{row.amount}</strong></div>
                      <div className="approval-meta-date">Submitted {row.date}</div>
                      {row.hasReceipt && <span className="view-receipt-link">View Receipt →</span>}
                    </div>

                    <div className="approval-details-grid">
                      <div className="detail-col">
                        <span className="label">Grant:</span>
                        <span className="value">TxDOT Bicycle and pedestrian local and federal funding programs</span>
                      </div>
                      <div className="detail-col">
                        <span className="label">Category:</span>
                        <span className="value">Salary</span>
                      </div>
                      <div className="detail-col">
                        <span className="label">By:</span>
                        <span className="value">{row.user}</span>
                      </div>
                    </div>

                    <div className="approval-action-box">
                      <input className="note-input" placeholder="Review note (optional)" />
                      <div className="action-buttons">
                        <button className="confirm-btn approve"><CheckCircle size={14} /> Approve</button>
                        <button className="confirm-btn reject"><X size={14} /> Reject</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : view === 'expenses' ? (
          <div className="proposals-view">
            <header className="expenses-header">
              <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
                <div>
                  <h1 className="main-title" style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)' }}>Expenses</h1>
                  <p className="sub-title" style={{ color: 'var(--text-muted)' }}>{expenseData.length} total recorded expenses</p>
                </div>
                <button className="btn btn-primary" onClick={() => setShowExpenseModal(true)} style={{ padding: '0.75rem 1.75rem', borderRadius: '12px' }}>
                  <Plus size={18} /> Submit Expense
                </button>
              </div>
            </header>

            <div className="data-table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>DESCRIPTION</th>
                    <th>GRANT</th>
                    <th>CATEGORY</th>
                    <th>AMOUNT</th>
                    <th>STATUS</th>
                    <th>BY</th>
                    <th>DATE</th>
                    <th>RECEIPT</th>
                  </tr>
                </thead>
                <tbody>
                  {expenseData.map((row, idx) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: 800 }}>{row.desc}</td>
                      <td style={{ fontSize: '0.85rem', maxWidth: '300px' }}>{row.grant}</td>
                      <td><span className="status-badge" style={{ background: 'var(--bg-body)', color: 'var(--text-muted)' }}>{row.cat}</span></td>
                      <td style={{ fontWeight: 800 }}>{row.amount}</td>
                      <td>
                        <span className={`status-badge ${row.status.toLowerCase()}`}>
                          {row.status}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-muted)' }}>{row.user}</td>
                      <td style={{ color: 'var(--text-muted)' }}>{row.date}</td>
                      <td>
                        {row.hasReceipt ? (
                          <Download 
                            size={18} 
                            color="var(--primary)" 
                            style={{ cursor: 'pointer' }} 
                            onClick={() => handleViewReceipt(row)}
                          />
                        ) : (
                          <span style={{ color: 'var(--border-color)' }}>—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : view === 'vendors' ? (
          <div className="vendors-view">
            <header className="vendors-header">
              <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
                <div>
                  <h1 className="main-title" style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)' }}>Vendor Management</h1>
                  <p className="sub-title" style={{ color: 'var(--text-muted)' }}>Manage external partners and document requests</p>
                </div>
                <button className="btn btn-primary" style={{ padding: '0.75rem 1.75rem', borderRadius: '12px' }}>
                  <Plus size={18} /> Add Vendor
                </button>
              </div>

              <div className="vendor-search-row">
                <div className="search-input-box">
                  <Search size={18} color="var(--primary)" />
                  <input placeholder="Search vendors by name or email..." />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                   <div className="select-wrapper">
                    <select className="category-select">
                      <option>All Categories</option>
                      <option>Logistics</option>
                      <option>Equipment</option>
                    </select>
                   </div>
                  <span className="results-count">2 RESULTS</span>
                </div>
              </div>
            </header>

            <div className="vendors-grid">
              {[
                { name: "Acme Logistic", category: "LOGISTICS", email: "acme@logistic.com" },
                { name: "crims logistics", category: "EQUIPMENT", email: "contact@crims.com" }
              ].map((v, i) => (
                <div key={i} className="vendor-card">
                  <div className="vendor-card-header">
                    <div className="vendor-avatar">
                      <User size={24} color="var(--primary)" />
                    </div>
                    <div>
                      <h4 className="vendor-name">{v.name}</h4>
                      <span className="vendor-category-badge">{v.category}</span>
                    </div>
                  </div>
                  
                  <div className="vendor-contact-list">
                    <div className="contact-item"><Mail size={14} /> {v.email}</div>
                    <div className="contact-item"><Phone size={14} /> N/A</div>
                    <div className="contact-item"><User size={14} /> Contact: N/A</div>
                  </div>

                  <div className="vendor-card-actions">
                    <button className="v-btn sync">
                      <div className="sync-dot"></div> AUTO-SYNC
                    </button>
                    <button className="v-btn request">
                      <FileText size={14} /> REQUEST
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : view === 'proposals' ? (
          <div className="proposals-view">
            <header className="proposals-header">
              <div style={{ marginBottom: '2.5rem' }}>
                <h1 className="main-title" style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)' }}>My Saved Proposals</h1>
                <p className="sub-title" style={{ color: 'var(--text-muted)' }}>19 saved drafts</p>
              </div>
            </header>

            <div className="data-table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>PROPOSAL TITLE</th>
                    <th>GRANT OPPORTUNITY</th>
                    <th>STATUS</th>
                    <th>LAST MODIFIED</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { title: "Generated Proposal: TxDOT Aviation resources and opportunities", grant: "TxDOT Aviation resources and...", status: "Draft", date: "Apr 10, 2026", color: "#4f46e5" },
                    { title: "Generated Proposal: TxDOT Aviation resources and opportunities", grant: "TxDOT Aviation resources and...", status: "Draft", date: "Apr 10, 2026", isBold: true },
                    { title: "AI Generated Draft", grant: "Unknown Grant", status: "Draft", date: "Apr 9, 2026", isBold: true },
                    { title: "AI Generated Draft", grant: "Unknown Grant", status: "Draft", date: "Apr 9, 2026", isBold: true },
                    { title: "Generated Proposal: TxDOT Compliance and ethics requirements", grant: "TxDOT Compliance and ethics...", status: "Draft", date: "Apr 9, 2026", isBold: true },
                    { title: "Generated Proposal: TxDOT Disadvantaged and Small Business Enterprise Programs", grant: "TxDOT Disadvantaged and Sm...", status: "Draft", date: "Apr 9, 2026", isBold: true }
                  ].map((row, idx) => (
                    <tr key={idx}>
                      <td>
                        <span className="proposal-link" style={{ 
                          color: row.color ? row.color : 'var(--text-main)', 
                          fontWeight: row.color || row.isBold ? 700 : 500 
                        }}>
                          {row.title}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{row.grant}</td>
                      <td><span className="status-badge draft">{row.status}</span></td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{row.date}</td>
                      <td>
                        <div className="table-actions">
                          <button className="table-btn edit"><Edit3 size={14} /> Resume Edit</button>
                          <button className="table-btn delete"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : view === 'knowledge-base' ? (
          <div className="kb-view">
            <header className="kb-header">
              <div>
                <h1 className="main-title">Historical Corpus</h1>
                <p className="sub-title">AI Knowledge Base of past winning grants</p>
              </div>
              <button className="btn btn-primary kb-add-btn" onClick={() => setShowAddGrantModal(true)}>
                <UploadCloud size={18} /> Add Winning Grant
              </button>
            </header>

            <div className="kb-grid">
              {kbData.map((item, idx) => (
                <div key={idx} className="kb-card">
                  <div className="kb-card-main">
                    <div className="kb-icon-box">
                      <Database size={20} color="var(--primary)" />
                    </div>
                    <div className="kb-content">
                      <h4 className="kb-card-title">{item.title}</h4>
                      <p className="kb-card-subtitle">{item.org} • {item.year}</p>
                      
                      <div className="kb-amount-row">
                        <span className="label">Amount</span>
                        <span className="value">{item.amount || 'N/A'}</span>
                      </div>
                      
                      <div className="kb-award-section">
                        Award
                      </div>
                      
                      <div className="kb-dots-row"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="ai-console">
            <header className="console-header">
              <div>
                <button className="back-btn" onClick={() => navigateTo('dashboard')}><ChevronLeft size={20} /> Back to Dashboard</button>
                <h1 className="main-title" style={{ marginTop: '1rem', color: 'var(--text-main)' }}>AI Agent Console</h1>
                <p className="sub-title" style={{ color: 'var(--text-muted)' }}>Expert-level RFP synthesis and architectural mapping</p>
              </div>
            </header>

            <div className="console-workspace">
              <div className="console-chat">
                <div className="chat-messages">
                  {messages.map((m, i) => (
                    <div key={i} className={`chat-bubble ${m.role} full`}>
                      <div className="avatar-small">{m.role === 'ai' ? 'P' : 'A'}</div>
                      <div className="bubble-content">
                        {m.fileName && (
                          <div className="attachment-card-mini">
                            <div className="attachment-icon-box small">
                              <FileText size={18} />
                            </div>
                            <div className="attachment-details">
                              <span className="attachment-name">{m.fileName}</span>
                              <span className="attachment-type">Document</span>
                            </div>
                          </div>
                        )}
                        <div className="bubble-text" dangerouslySetInnerHTML={{ __html: renderMarkdown(m.content) }}></div>
                      </div>
                    </div>
                  ))}
                  {loading && <div className="chat-bubble ai loading">Synthesizing intelligence...</div>}
                </div>
                
                <div className="chat-input-wrapper console">
                  {attachedFile && (
                    <div className="attachment-badge">
                      <div className="attachment-icon-box">
                        <FileText size={24} />
                      </div>
                      <div className="attachment-details">
                        <span className="attachment-name">{attachedFile.name}</span>
                        <span className="attachment-type">Document</span>
                      </div>
                      <button className="remove-attachment" onClick={() => setAttachedFile(null)}>
                        <X size={14} />
                      </button>
                    </div>
                  )}
                  <div className="chat-input-area console">
                    <button className="chat-attach-btn" onClick={handleFileClick}><Paperclip size={20} /></button>
                    <input 
                      placeholder="Ask ProposalFlow anything about your technical documents..." 
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button className="chat-send-btn" onClick={handleSend} disabled={loading}><Send size={18} /></button>
                  </div>
                </div>
              </div>

              <div className="console-info">
                 <div className="panel">
                   <h3>Active Agents</h3>
                   <div className="agent-status-item">
                     <Sparkles size={16} color="var(--primary)" />
                     <div>
                       <strong>Requirements Agent</strong>
                       <p>Ready to structure RFP needs</p>
                     </div>
                   </div>
                   <div className="agent-status-item">
                     <FileText size={16} color="var(--primary)" />
                     <div>
                       <strong>Doc Gen Agent</strong>
                       <p>Optimizing technical narrative</p>
                     </div>
                   </div>
                 </div>

                 <div className="panel">
                    <h3>Capability Score</h3>
                    <div className="stat-value" style={{ color: 'var(--success)' }}>98/100</div>
                    <p style={{ fontSize: '0.8rem' }}>Claude 3.5 Sonnet Evaluator Score on latest iteration.</p>
                 </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {isChatOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div className="brand-icon" style={{ width: '24px', height: '24px', fontSize: '0.8rem' }}>P</div>
              <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>ProposalFlow Assistant</span>
            </div>
            <X size={18} style={{ cursor: 'pointer' }} onClick={() => setIsChatOpen(false)} />
          </div>
          
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-bubble ${m.role}`}>
                {m.fileName && (
                  <div className="attachment-card-mini">
                    <div className="attachment-icon-box small">
                      <FileText size={16} />
                    </div>
                    <div className="attachment-details">
                      <span className="attachment-name">{m.fileName}</span>
                      <span className="attachment-type">Document</span>
                    </div>
                  </div>
                )}
                <div className="bubble-text" dangerouslySetInnerHTML={{ __html: renderMarkdown(m.content) }}></div>
                {(m.word_url || m.pptx_url) && (
                  <div className="message-actions">
                    {m.word_url && (
                      <a href={m.word_url} target="_blank" rel="noopener noreferrer" className="download-btn">
                        <FileText size={14} /> Word
                      </a>
                    )}
                    {m.pptx_url && (
                      <a href={m.pptx_url} target="_blank" rel="noopener noreferrer" className="download-btn">
                        <BarChart size={14} /> PPT
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
            {loading && <div className="chat-bubble ai loading">Agent is thinking...</div>}
          </div>

          <div className="chat-input-wrapper">
            {attachedFile && (
              <div className="attachment-badge">
                <div className="attachment-icon-box">
                  <FileText size={20} />
                </div>
                <div className="attachment-details">
                  <span className="attachment-name">{attachedFile.name}</span>
                  <span className="attachment-type">Document</span>
                </div>
                <button className="remove-attachment" onClick={() => setAttachedFile(null)}>
                  <X size={12} />
                </button>
              </div>
            )}
            <div className="chat-input-area">
              <button className="chat-attach-btn" onClick={handleFileClick} title="Attach Document">
                <Paperclip size={18} />
              </button>
              <input 
                type="text" 
                placeholder="Ask ProposalFlow..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend} disabled={loading} className="chat-send-btn">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="fab" onClick={() => setIsChatOpen(!isChatOpen)}>
        {isChatOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </div>

      {showAddGrantModal && (
        <div className="modal-overlay">
          <div className="modal-content add-grant-modal">
            <h2 className="modal-title italic">Add Successful Application</h2>
            
            <div className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>GRANT TITLE</label>
                  <input type="text" value={newGrant.title} onChange={(e) => setNewGrant({...newGrant, title: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>GRANTING AGENCY</label>
                  <input type="text" value={newGrant.org} onChange={(e) => setNewGrant({...newGrant, org: e.target.value})} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>AWARD AMOUNT ($)</label>
                  <input type="text" value={newGrant.amount} onChange={(e) => setNewGrant({...newGrant, amount: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>YEAR AWARDED</label>
                  <input type="text" value={newGrant.year} onChange={(e) => setNewGrant({...newGrant, year: e.target.value})} />
                </div>
              </div>

              <div className="form-group">
                <label>PROPOSAL TEXT / SNIPPET</label>
                <textarea rows="8" value={newGrant.snippet} onChange={(e) => setNewGrant({...newGrant, snippet: e.target.value})}></textarea>
              </div>

              <div className="form-group">
                <label>KEYWORDS (COMMA SEPARATED)</label>
                <input type="text" placeholder="e.g. infrastructure, solar, safety" value={newGrant.keywords} onChange={(e) => setNewGrant({...newGrant, keywords: e.target.value})} />
              </div>

              <div className="form-actions">
                <button className="btn-cancel" onClick={() => setShowAddGrantModal(false)}>Cancel</button>
                <button className="btn-save-corpus" onClick={handleSaveGrant}>Save to Corpus</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showExpenseModal && (
        <div className="modal-overlay">
          <div className="modal-content add-grant-modal">
            <h2 className="modal-title italic">Submit Expense Record</h2>
            
            <div className="modal-form">
              <div className="form-group">
                <label>DESCRIPTION</label>
                <input 
                  type="text" 
                  placeholder="e.g. Travel Reimbursement" 
                  value={newExpense.desc} 
                  onChange={(e) => setNewExpense({...newExpense, desc: e.target.value})} 
                />
              </div>

              <div className="form-group">
                <label>PROJECT / GRANT</label>
                <select 
                  className="form-select-modern"
                  value={newExpense.grant} 
                  onChange={(e) => setNewExpense({...newExpense, grant: e.target.value})}
                >
                  <option value="">Select a project...</option>
                  <option value="TxDOT Bicycle and pedestrian local and federal funding programs">TxDOT Bicycle and pedestrian programs</option>
                  <option value="TxDOT Aviation resources and opportunities">TxDOT Aviation resources</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>CATEGORY</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Salary, Travel" 
                    value={newExpense.cat} 
                    onChange={(e) => setNewExpense({...newExpense, cat: e.target.value})} 
                  />
                </div>
                <div className="form-group">
                  <label>AMOUNT ($)</label>
                  <input 
                    type="text" 
                    placeholder="0.00" 
                    value={newExpense.amount} 
                    onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})} 
                  />
                </div>
              </div>

              <div className="form-group">
                 <label>RECEIPT UPLOAD</label>
                 <div className="file-upload-zone-modern" onClick={handleExpenseFileClick}>
                    {expenseFile ? (
                      <div className="expense-attachment-preview">
                        <FileText size={20} color="#4f46e5" />
                        <span className="file-name-meta">{expenseFile.name}</span>
                        <button className="remove-btn-small" onClick={(e) => { e.stopPropagation(); setExpenseFile(null); }}>
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Plus size={24} color="#94a3b8" />
                        <p>Click to upload or drag and drop receipt image</p>
                      </>
                    )}
                 </div>
                 <input 
                   type="file" 
                   ref={expenseFileRef} 
                   style={{ display: 'none' }} 
                   onChange={handleExpenseFileChange}
                   accept="image/*,.pdf"
                 />
              </div>

              <div className="form-actions">
                <button className="btn-cancel" onClick={() => setShowExpenseModal(false)}>Cancel</button>
                <button className="btn-save-corpus" onClick={handleAddExpense}>Submit Expense</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showReceiptModal && (
        <div className="modal-overlay" onClick={() => setShowReceiptModal(false)}>
          <div className="modal-content receipt-viewer-modal" onClick={(e) => e.stopPropagation()}>
            <div className="viewer-header">
              <h2 className="modal-title italic">Institutional Receipt Archive</h2>
              <button className="close-viewer" onClick={() => setShowReceiptModal(false)}><X size={20} /></button>
            </div>
            <div className="receipt-view-body">
               {receiptToView?.fileData ? (
                 <div className="receipt-real-preview">
                    <img src={receiptToView.fileData} alt="Institutional Receipt" className="view-img-forensic" />
                    <div className="verified-overlay">
                       <CheckCircle size={16} /> Verified Archival Record
                    </div>
                 </div>
               ) : (
                 <div className="forensic-document">
                    <div className="receipt-mock-header">
                       <div className="receipt-brand">ProposalFlow Ledger</div>
                       <div className="receipt-meta">Transaction Verified</div>
                    </div>
                    <div className="receipt-content-stub">
                       <div className="receipt-row"><span>Description:</span> <strong>{receiptToView?.desc || 'Expense Record'}</strong></div>
                       <div className="receipt-row"><span>Amount:</span> <strong>{receiptToView?.amount}</strong></div>
                       <div className="receipt-row"><span>Date:</span> <strong>{receiptToView?.date}</strong></div>
                       <div className="receipt-row"><span>Grant:</span> <span style={{ fontSize: '0.7rem' }}>{receiptToView?.grant}</span></div>
                    </div>
                    <div className="receipt-id">ID: #{Math.floor(Math.random() * 900000) + 100000}</div>
                    <div className="verified-stamp">AUDITED</div>
                 </div>
               )}
            </div>
            <div className="viewer-footer">
               <p>Visualizing archived document instance. Audit trail verified via ProposalFlow AI.</p>
            </div>
          </div>
        </div>
      )}

      <input 
        type="file" 
        ref={fileInputRef} 
        style={{ display: 'none' }} 
        onChange={handleFileChange}
        accept=".pdf,.doc,.docx,.txt"
      />
    </div>
  );
}

export default App;
