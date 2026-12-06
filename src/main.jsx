import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight, ArrowUpRight, Bell, BookOpen, CalendarDays, Check,
  ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3, Command,
  GraduationCap, LayoutDashboard, ListTodo, Menu, MoreHorizontal, Plus,
  Search, Settings2, Sparkles, X
} from 'lucide-react';
import './styles.css';

const seedTasks = [
  { id: 1, title: 'Finish quadratic equations worksheet', course: 'Mathematics', color: 'violet', due: 'Today, 3:30 PM', done: false, type: 'Homework' },
  { id: 2, title: 'Read chapter 8 — The Great Gatsby', course: 'English literature', color: 'blue', due: 'Today, 6:00 PM', done: false, type: 'Reading' },
  { id: 3, title: 'Lab report: cellular respiration', course: 'Biology', color: 'green', due: 'Tomorrow', done: false, type: 'Project' },
  { id: 4, title: 'Review notes for the unit quiz', course: 'World history', color: 'orange', due: 'Fri, Dec 11', done: true, type: 'Study' }
];

const initialClasses = [
  { time: '08:30', end: '09:20', name: 'Mathematics', detail: 'Room 204 · Mr. Parker', color: 'violet', now: false },
  { time: '09:35', end: '10:25', name: 'English literature', detail: 'Room 118 · Ms. Wells', color: 'blue', now: true },
  { time: '10:40', end: '11:30', name: 'Biology', detail: 'Science lab · Dr. Kim', color: 'green', now: false },
  { time: '12:15', end: '13:05', name: 'World history', detail: 'Room 302 · Mr. Lewis', color: 'orange', now: false }
];

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'tasks', label: 'Assignments', icon: ListTodo },
  { id: 'courses', label: 'My courses', icon: BookOpen },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'grades', label: 'Grades', icon: GraduationCap }
];

function dateLabel() {
  return new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());
}

function App() {
  const [active, setActive] = useState('overview');
  const [tasks, setTasks] = useState(() => {
    try { const saved = localStorage.getItem('daymark-tasks'); return saved ? JSON.parse(saved) : seedTasks; } catch { return seedTasks; }
  });
  const [filter, setFilter] = useState('All tasks');
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [month, setMonth] = useState(new Date());

  const saveTasks = (next) => { setTasks(next); localStorage.setItem('daymark-tasks', JSON.stringify(next)); };
  const toggleTask = (id) => saveTasks(tasks.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  const addTask = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveTasks([{ id: Date.now(), title: data.get('title'), course: data.get('course'), color: 'violet', due: data.get('due') || 'No due date', done: false, type: data.get('type') }, ...tasks]);
    setModalOpen(false); setNotice('Assignment added'); window.setTimeout(() => setNotice(''), 2400);
  };

  const visibleTasks = useMemo(() => {
    const base = filter === 'Completed' ? tasks.filter((t) => t.done) : filter === 'To do' ? tasks.filter((t) => !t.done) : tasks;
    return query ? base.filter((t) => `${t.title} ${t.course}`.toLowerCase().includes(query.toLowerCase())) : base;
  }, [tasks, filter, query]);

  const pageTitle = navItems.find((item) => item.id === active)?.label || 'Overview';

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><span /><span /><span /></div><span>daymark</span></div>
      <button className="student-switcher" onClick={() => setNotice('You’re viewing your personal workspace')}>
        <div className="avatar">S</div><span className="student-copy"><b>Student space</b><small>Personal planner</small></span><ChevronDown size={15} />
      </button>
      <div className="nav-label">WORKSPACE</div>
      <nav aria-label="Main navigation">{navItems.map(({ id, label, icon: Icon }) => <button key={id} className={`nav-item ${active === id ? 'selected' : ''}`} onClick={() => { setActive(id); setMobileOpen(false); }}><Icon size={18} strokeWidth={1.8} /><span>{label}</span>{id === 'tasks' && <span className="nav-count">{tasks.filter((t) => !t.done).length}</span>}</button>)}</nav>
      <div className="sidebar-divider" />
      <div className="nav-label">YOUR COURSES <button aria-label="Add a course" className="tiny-plus" onClick={() => setNotice('Course editing is coming soon')}><Plus size={14} /></button></div>
      <button className="course-link" onClick={() => setActive('courses')}><i className="course-dot violet-dot" />Mathematics</button>
      <button className="course-link" onClick={() => setActive('courses')}><i className="course-dot blue-dot" />English literature</button>
      <button className="course-link" onClick={() => setActive('courses')}><i className="course-dot green-dot" />Biology</button>
      <button className="course-link" onClick={() => setActive('courses')}><i className="course-dot orange-dot" />World history</button>
      <div className="sidebar-bottom">
        <div className="week-card"><div className="week-head"><span>Assignment progress</span><MoreHorizontal size={16} /></div><div className="week-progress"><div><b>{tasks.filter((task) => task.done).length} of {tasks.length}</b><small>assignments done</small></div><div className="progress-ring" style={{ '--week-progress': `${tasks.length ? Math.round(tasks.filter((task) => task.done).length / tasks.length * 100) : 0}%` }}><span>{tasks.length ? Math.round(tasks.filter((task) => task.done).length / tasks.length * 100) : 0}%</span></div></div><div className="progress-line"><i style={{ width: `${tasks.length ? tasks.filter((task) => task.done).length / tasks.length * 100 : 0}%` }} /></div><small className="week-note">You’re making steady progress.</small></div>
        <button className="nav-item muted" onClick={() => setNotice('Help center is coming soon')}><CircleHelp size={18} /><span>Help & feedback</span></button>
        <div className="user-row"><div className="avatar avatar-user">S</div><div className="student-copy"><b>My account</b><small>Student</small></div><Settings2 size={17} /></div>
      </div>
    </aside>

    {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}

    <main className="main-area">
      <header className="topbar">
        <button className="mobile-menu icon-button" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
        <div className="breadcrumbs"><span>Workspace</span><ChevronRight size={14} /><b>{pageTitle}</b></div>
        <div className="top-actions"><button className={`search-trigger ${searchOpen ? 'search-active' : ''}`} onClick={() => { setSearchOpen(!searchOpen); setQuery(''); }}><Search size={16} /><span>Search</span><kbd><Command size={11} /> K</kbd></button><button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotice('You’re all caught up')}><Bell size={18} /><i /></button><div className="top-avatar">S</div></div>
      </header>

      {searchOpen && <div className="search-panel"><Search size={17} /><input autoFocus placeholder="Search assignments and courses…" value={query} onChange={(e) => setQuery(e.target.value)} /><button onClick={() => { setSearchOpen(false); setQuery(''); }} aria-label="Close search"><X size={17} /></button></div>}

      <div className="page-content">
        {active === 'overview' ? <>
          <section className="welcome-row"><div><div className="date-kicker"><span className="sun-icon">✳</span>{dateLabel()}</div><h1>Your day, in good shape.</h1><p className="welcome-subtitle">A little structure goes a long way. Here’s what’s on your plate.</p></div><button className="primary-button" onClick={() => setModalOpen(true)}><Plus size={17} />New assignment</button></section>

          <section className="summary-grid" aria-label="Study overview">
            <article className="summary-card focus-card"><div className="summary-top"><span>Focus for today</span><span className="summary-icon focus-icon"><Sparkles size={16} /></span></div><div className="focus-number">{tasks.filter((task) => !task.done).length} <small>things to do</small></div><div className="summary-bottom"><span className="summary-positive"><ArrowDownRight size={14} /> One at a time</span><span>{tasks.filter((task) => !task.done && task.due.includes('Today')).length} due today</span></div></article>
            <article className="summary-card"><div className="summary-top"><span>Assignments done</span><span className="summary-icon"><Check size={16} /></span></div><div className="summary-number">{tasks.filter((task) => task.done).length}<span className="summary-muted"> / {tasks.length}</span></div><div className="summary-bottom"><span className="summary-positive">{tasks.length ? `${Math.round(tasks.filter((task) => task.done).length / tasks.length * 100)}% complete` : 'Nothing due yet'}</span><div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /></div></div></article>
            <article className="summary-card"><div className="summary-top"><span>Average grade</span><span className="summary-icon"><GraduationCap size={16} /></span></div><div className="summary-number">91<span className="summary-muted">%</span></div><div className="summary-bottom"><span className="summary-positive"><ArrowUpRight size={14} /> Looking good</span><span>Across 4 courses</span></div></article>
          </section>

          <div className="content-grid">
            <section className="panel assignments-panel"><div className="panel-heading"><div><h2>Assignments</h2><p>Keep the little things moving.</p></div><button className="text-button" onClick={() => setActive('tasks')}>See all <ArrowUpRight size={14} /></button></div>
              <div className="task-tabs">{['All tasks', 'To do', 'Completed'].map((item) => <button key={item} className={filter === item ? 'tab-active' : ''} onClick={() => setFilter(item)}>{item}{item === 'To do' && <span>{tasks.filter((t) => !t.done).length}</span>}</button>)}</div>
              <div className="task-list">{visibleTasks.length ? visibleTasks.slice(0, 4).map((task) => <TaskRow key={task.id} task={task} onToggle={toggleTask} />) : <div className="empty-state"><Check size={20} /><span>Nothing here yet. Enjoy the breathing room.</span></div>}</div>
              <button className="add-inline" onClick={() => setModalOpen(true)}><Plus size={15} />Add an assignment</button>
            </section>

            <section className="panel schedule-panel"><div className="panel-heading"><div><h2>Today’s schedule</h2><p>{new Intl.DateTimeFormat('en', { weekday: 'long' }).format(new Date())} · a look at your classes</p></div><button className="icon-button panel-more" aria-label="Schedule options" onClick={() => setNotice('Showing your school day')}><MoreHorizontal size={19} /></button></div>
              <div className="schedule-list">{initialClasses.map((item) => <div key={item.name} className={`schedule-row ${item.now ? 'class-now' : ''}`}><div className="time-col">{item.time}<small>{item.end}</small></div><div className={`class-marker ${item.color}`} /><div className="class-info"><b>{item.name}</b><small>{item.detail}</small></div>{item.now && <span className="now-label"><i />NOW</span>}</div>)}</div>
              <button className="schedule-link" onClick={() => setActive('calendar')}>Open calendar <ArrowUpRight size={14} /></button>
            </section>

            <section className="panel courses-panel"><div className="panel-heading"><div><h2>Your courses</h2><p>How things are going this term.</p></div><button className="text-button" onClick={() => setActive('courses')}>View all <ArrowUpRight size={14} /></button></div>
              <div className="course-progress-list"><CourseProgress name="Mathematics" teacher="Mr. Parker" grade="94" color="violet" progress="82%" /><CourseProgress name="English literature" teacher="Ms. Wells" grade="89" color="blue" progress="70%" /><CourseProgress name="Biology" teacher="Dr. Kim" grade="92" color="green" progress="76%" /><CourseProgress name="World history" teacher="Mr. Lewis" grade="88" color="orange" progress="64%" /></div>
            </section>

            <section className="quote-panel"><div className="quote-mark">“</div><p>Small steps every day add up to big things.</p><span>A note for your week</span><div className="quote-decoration"><i /><i /><i /><i /><i /></div></section>
          </div>
        </> : <SubPage active={active} tasks={tasks} onToggle={toggleTask} onAdd={() => setModalOpen(true)} month={month} setMonth={setMonth} />}
        <footer className="page-footer"><span>Take it at your own pace.</span><span>Daymark <span className="footer-dot">·</span> your school day, in view</span></footer>
      </div>
    </main>

    {notice && <div className="toast"><Check size={16} />{notice}<button aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={15} /></button></div>}
    {modalOpen && <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}><form className="modal" onSubmit={addTask}><div className="modal-heading"><div><div className="modal-icon"><ListTodo size={19} /></div><h2>Add an assignment</h2><p>Put a task on your list so it’s easy to find later.</p></div><button type="button" className="icon-button" onClick={() => setModalOpen(false)} aria-label="Close"><X size={18} /></button></div><label>Assignment name<input name="title" placeholder="e.g. Finish the lab report" required maxLength="90" /></label><div className="form-row"><label>Course<select name="course"><option>Mathematics</option><option>English literature</option><option>Biology</option><option>World history</option></select></label><label>Type<select name="type"><option>Homework</option><option>Reading</option><option>Project</option><option>Study</option><option>Quiz</option></select></label></div><label>Due date<input name="due" type="date" /></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setModalOpen(false)}>Cancel</button><button className="primary-button" type="submit"><Plus size={16} />Add assignment</button></div></form></div>}
  </div>;
}

function TaskRow({ task, onToggle }) {
  return <div className={`task-row ${task.done ? 'task-complete' : ''}`}><button className={`task-check ${task.done ? 'checked' : ''}`} aria-label={task.done ? `Mark ${task.title} incomplete` : `Mark ${task.title} complete`} onClick={() => onToggle(task.id)}>{task.done && <Check size={13} />}</button><div className="task-details"><b>{task.title}</b><div className="task-meta"><i className={`course-dot ${task.color}-dot`} />{task.course}<span className="meta-dot">·</span><span>{task.type}</span></div></div><div className={`due-label ${task.due.includes('Today') ? 'due-today' : ''}`}><Clock3 size={13} />{task.due}</div><button className="row-more" aria-label={`More options for ${task.title}`} onClick={() => onToggle(task.id)}><MoreHorizontal size={17} /></button></div>;
}

function CourseProgress({ name, teacher, grade, color, progress }) {
  return <div className="course-progress-row"><div className={`course-symbol ${color}`}>{name.slice(0, 1)}</div><div className="course-progress-main"><div className="course-progress-top"><div><b>{name}</b><small>{teacher}</small></div><strong>{grade}<span>%</span></strong></div><div className="course-track"><i className={color} style={{ width: progress }} /></div></div></div>;
}

function SubPage({ active, tasks, onToggle, onAdd, month, setMonth }) {
  const names = { tasks: 'Assignments', courses: 'My courses', calendar: 'Calendar', grades: 'Grades' };
  const title = names[active] || 'Overview';
  const descriptions = { tasks: 'Everything you’re working on, all in one place.', courses: 'A quick view of the classes you’re taking this term.', calendar: 'A little look ahead helps the week feel lighter.', grades: 'Keep an eye on your progress, one class at a time.' };
  return <><section className="subpage-heading"><div><div className="date-kicker"><span className="sun-icon">✳</span>{dateLabel()}</div><h1>{title}</h1><p className="welcome-subtitle">{descriptions[active]}</p></div>{active === 'tasks' && <button className="primary-button" onClick={onAdd}><Plus size={17} />New assignment</button>}</section>
    {active === 'tasks' && <section className="panel subpage-panel"><div className="panel-heading"><div><h2>All assignments</h2><p>{tasks.filter((t) => !t.done).length} still to do · {tasks.filter((t) => t.done).length} completed</p></div></div><div className="task-list">{tasks.map((task) => <TaskRow key={task.id} task={task} onToggle={onToggle} />)}</div>{tasks.length === 0 && <div className="empty-state">No assignments yet. Add one when you’re ready.</div>}</section>}
    {active === 'courses' && <div className="sub-courses-grid">{[
      { name: 'Mathematics', teacher: 'Mr. Parker', grade: '94', color: 'violet', detail: 'Algebra II · Room 204', next: 'Quadratic equations worksheet · Today' },
      { name: 'English literature', teacher: 'Ms. Wells', grade: '89', color: 'blue', detail: 'American literature · Room 118', next: 'The Great Gatsby, chapter 8 · Today' },
      { name: 'Biology', teacher: 'Dr. Kim', grade: '92', color: 'green', detail: 'Cellular biology · Science lab', next: 'Cellular respiration report · Tomorrow' },
      { name: 'World history', teacher: 'Mr. Lewis', grade: '88', color: 'orange', detail: 'Modern history · Room 302', next: 'Unit review · Friday' }
    ].map((c) => <article className="panel full-course-card" key={c.name}><div className={`course-symbol ${c.color}`}>{c.name.slice(0,1)}</div><div className="full-course-title"><h2>{c.name}</h2><p>{c.detail}</p></div><div className="full-course-grade"><strong>{c.grade}%</strong><small>current grade</small></div><div className="course-track"><i className={c.color} style={{ width: `${c.grade}%` }} /></div><div className="next-assignment"><span>UP NEXT</span><p>{c.next}</p></div><div className="teacher-line"><GraduationCap size={15} />{c.teacher}</div></article>)}</div>}
    {active === 'calendar' && <section className="panel calendar-panel"><div className="calendar-top"><div><h2>{month.toLocaleDateString('en', { month: 'long', year: 'numeric' })}</h2><p>Your week at a glance</p></div><div className="calendar-arrows"><button className="icon-button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} aria-label="Previous month"><ChevronLeft size={18} /></button><button className="icon-button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} aria-label="Next month"><ChevronRight size={18} /></button></div></div><CalendarGrid month={month} tasks={tasks} /></section>}
    {active === 'grades' && <section className="panel subpage-panel"><div className="panel-heading"><div><h2>Current grades</h2><p>Your progress across four courses.</p></div><div className="overall-grade"><strong>91%</strong><small>overall average</small></div></div><div className="grade-list">{[['Mathematics','94','A','violet'],['English literature','89','B+','blue'],['Biology','92','A-','green'],['World history','88','B+','orange']].map(([name, grade, letter, color]) => <div className="grade-row" key={name}><div className={`course-dot ${color}-dot`} /><div className="grade-course"><b>{name}</b><div className="course-track"><i className={color} style={{ width: `${grade}%` }} /></div></div><span className="grade-letter">{letter}</span><strong className="grade-score">{grade}<small>%</small></strong></div>)}</div><div className="grade-footnote"><Sparkles size={15} />You’re showing up and making progress. Keep it going.</div></section>}
  </>;
}

function CalendarGrid({ month, tasks }) {
  const year = month.getFullYear(), mo = month.getMonth();
  const first = new Date(year, mo, 1), total = new Date(year, mo + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7;
  const today = new Date();
  return <div className="calendar-grid"><div className="calendar-weekdays">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d) => <span key={d}>{d}</span>)}</div><div className="calendar-days">{Array.from({ length: Math.ceil((lead + total) / 7) * 7 }, (_, i) => { const day = i - lead + 1; const valid = day > 0 && day <= total; const isToday = valid && day === today.getDate() && mo === today.getMonth() && year === today.getFullYear(); const hasTask = valid && tasks.some((t) => !t.done && t.due.toLowerCase().includes(['sun','mon','tue','wed','thu','fri','sat'][new Date(year, mo, day).getDay()])); return <div key={i} className={`calendar-day ${!valid ? 'outside' : ''} ${isToday ? 'today' : ''}`}><span>{valid ? day : ''}</span>{hasTask && <i />}</div>; })}</div></div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
