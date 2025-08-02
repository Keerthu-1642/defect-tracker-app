import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
const users=[
  {username:"keerthu",password:"kee#123",role:"tester"},
  {username:"kee",password:"kee#123",role:"developer"}
 ]
 const [username,setusername]=useState("");
 const[password,setpassword]=useState("");
 const[isLoggedIn,setisLoggedIn]=useState(false);
const handleLogin=(e)=>{
e.preventDefault();
const user=users.find(
  (u)=>u.username === username && u.password===password);
  if(user){
   setisLoggedIn(true);
  }
  else{
    alert("invalid user");
  }
}
const handlelogout=()=>{
localStorage.removeItem('user');
setusername('');
setpassword('');
setisLoggedIn(false);
}
  return (
    <>
    <div className="app-bg mx-0"> 
          <div className="container vh-100 d-flex justify-content-center align-items-center " >
      <div className="row w-100">
        <div className="col-md-8 offset-md-2">
          <div className="card  rounded-4 shadow" >
            <div className="card-body"></div>
        <h1 className="card-title text-center mb-3 fw-4">Defect Tracker</h1>
        {isLoggedIn ? (
          <DefectDashboard onlogout={handlelogout} />
        ) : (
          <form onSubmit={handleLogin} style={{ maxWidth: 400, margin: "0 auto" }}>
            
            <legend className="text-center fw-bold">Login</legend>
            <div className="mb-3">
              <label className="form-label fw-bold">Username</label>
              <input
                type="text"
                className="form-control"
                placeholder="username"
                name="username"
                value={username}
                onChange={(e) => setusername(e.target.value)}
                required
              />
            </div>
            <div>
              <label  className="form-label fw-bold">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="password"
                name="password"
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                required
              />
            </div><br />
            <input type="submit" value="Sign In" className="btn w-100  mb-2" style={{ backgroundImage: "linear-gradient(120deg, #f6d365 0%, #fda085 100%)" }}/>
           
          </form>
        )}
      </div>
    </div>
      </div>
        </div></div>
          </>
  );
}

const DefectDashboard = ({ onlogout }) => {

const[defects,setDefects]=useState([]);
const[form,setForm]=useState({
  Category:'',
  Description:'',
  Priority:'',
  Status:'Open'
});
const [showForm,setShowForm]=useState(false);
const [showTable,setShowTable]=useState(false);
const [filterStatus,setFilterStatus]=useState('All');
const[filterPriority,setFilterPriority]=useState('All');
const handleChange=(e)=>{
setForm({
  ...form,[e.target.name]:e.target.value
});
}
const addDefect=(e)=>{
  e.preventDefault();
  setDefects([...defects,form]);
  setForm({
    Category:'',
    Description:'',
    Priority:'',
    Status:'Open'
  });
  setShowForm(false);
}
  const changeStatus = (index) => {
    setDefects(defects.map((defect, i) =>
      i === index
        ? { ...defect, Status: defect.Status === 'Open' ? 'Closed' : 'Open' }
        : defect
    ));
  }
const filteredDefects=defects.filter(defect =>{
  return(
    (filterStatus==='All' || defect.Status ===filterStatus) &&
  (filterPriority ==='All'|| defect.Priority === filterPriority)
  );
})
return (
  <div className="container py-4 ">
    <div className="card shadow-lg rounded-4 mb-0">
      <div className="card-body">
        <nav className="d-flex justify-content-between align-items-center mb-3">
          <span className="h4 mb-0 text-primary"></span>
          <button onClick={onlogout} className="btn btn-outline-danger btn-sm">Logout</button>
        </nav>
        <div className="mb-3 d-flex gap-2">
          <button onClick={() => setShowForm(true)} className="btn btn-success btn-sm">Add Defect</button>
          <button onClick={() => setShowTable(true)} className="btn btn-info btn-sm">View Defect</button>
        </div>
        {showForm && (
          <form onSubmit={addDefect} className="p-3 border rounded bg-light mb-4" style={{maxWidth: 500}}>
            <div className="mb-3">
              <label className="form-label">Defect Category</label>
              <input
                name="Category"
                value={form.Category}
                onChange={handleChange}
                required
                className="form-control"
                placeholder="Enter category"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                name="Description"
                value={form.Description}
                onChange={handleChange}
                required
                rows={3}
                className="form-control"
                placeholder="Enter description"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Priority</label>
              <select
                name="Priority"
                value={form.Priority}
                onChange={handleChange}
                required
                className="form-select"
              >
                <option value="">Select</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Status</label>
              <select
                name="Status"
                value={form.Status}
                onChange={handleChange}
                className="form-select"
              >
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
            <button type="submit" className="btn btn-success w-100">Add Defect</button>
          </form>
        )}

        {showTable && (
          <div className="mt-4">
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label me-2">Filter By Status</label>
                <select className="form-select d-inline-block w-auto" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                  <option value=''>All</option>
                  <option value='Open'>Open</option>
                  <option value='Closed'>Closed</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label me-2">Filter By Priority</label>
                <select className="form-select d-inline-block w-auto" value={filterPriority} onChange={e => setFilterPriority(e.target.value)}>
                  <option value="">All</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>
            <div className="table-responsive">
              <table className="table table-bordered table-striped align-middle">
                <thead className="table-primary">
                  <tr>
                    <th>Category</th>
                    <th>Description</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDefects.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center text-muted">No defects found.</td>
                    </tr>
                  ) : (
                    filteredDefects.map((defect, idx) => (
                      <tr key={idx}>
                        <td>{defect.Category}</td>
                        <td>{defect.Description}</td>
                        <td>{defect.Priority}</td>
                        <td>
                          <span className={`badge ${defect.Status === 'Open' ? 'bg-success' : 'bg-secondary'}`}>
                            {defect.Status}
                          </span>
                        </td>
                        <td>
                          <button onClick={() => changeStatus(idx)} className="btn btn-sm btn-outline-primary">
                            {defect.Status === 'Open' ? 'Close' : 'Reopen'}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);
};
export default App
