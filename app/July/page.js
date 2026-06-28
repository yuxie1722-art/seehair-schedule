"use client"
import { useEffect, useState } from 'react';

export default function Home() {
  const [showForm,setShowForm] = useState(false);{/*useState就是为了修改变量的时候整个页面全部更新*/}
  const [taskType,setTaskType] = useState('ointment');
  const [taskDay,setTaskDay] = useState('1');
  const [taskTime,setTaskTime] = useState('8');
  const [taskNote,setTaskNote] = useState('');
  const [tasks,setTasks] = useState([]);
  const [viewingTask,setViewingTask] = useState(null);
  useEffect(() => {
    const savedTasks = localStorage.getItem('seehair-tasks-july');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  },[]);
  return(
    <div style={{ textAlign: 'center',maxWidth:'800px',margin: '0 auto', padding: '40px'}}>{/*0是上下页边距，auto是自动分配左右页边距。padding是内容内部四周留白*/}
      <h1 style={{fontSize: '3.5rem',color:'#58c9fb'}}>SeeHair Schedule July</h1>
      <div style={{ display:'flex',gap:'15px',justifyContent:'center',marginBottom:'30px'}}>
        <button 
        onClick={() => setShowForm(true)}
        style={{padding: '10px 20px',fontSize:'1.2rem',borderRadius: '8px',border:'none',backgroundColor:'#a3e1fd',color:'white',cursor:'point'}}>addEvent</button>

      </div>
      
      {showForm && (
        <div style={{
          position:'fixed',top:0,left:0,right:0,bottom:0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',justifyContent: 'center',alignItems:'center'}}>
          <div style={{backgroundColor:'white',padding:'30px',borderRadius:'10px',minWidth: '300px'}}>
            <h2 style={{marginTop:0}}>setting</h2>
            <div style={{marginBottom:'20px'}}>
              <p style={{fontWeight:'bold',marginBottom:'8px'}}>type</p>
              <div style={{display:'flex',gap:'10px',justifyContent: 'center',alignItems:'center'}}>
                <button 
                onClick={() => setTaskType('ointment')}
                style={{padding: '10px 20px',fontSize:'1rem',borderRadius: '8px',border:'none',cursor:'point',backgroundColor: taskType === 'ointment' ? '#6bc072' : '#E8F5E9',color:taskType === 'ointment' ? 'white' : 'black', cursor:'point'}}>ointment</button>
                <button 
                onClick={() => setTaskType('wash')}
                style={{padding: '10px 20px',fontSize:'1rem',borderRadius: '8px',border:'none',cursor:'point',backgroundColor: taskType === 'wash' ? '#58c9fb' : '#dcedfa',color:taskType === 'wash' ? 'white' : 'black', cursor:'point'}}>wash</button>
              </div>
            
            </div>
            <div style={{marginBottom:'20px'}}>
              <p style={{fontWeight:'bold',marginBottom:'8px'}}>date</p>
              <select 
                value={taskDay}
                onChange={(e) => setTaskDay(e.target.value)}
                style={{ padding:'8px',fontSize:'1rem',borderRadius:'6px',width:'100%'}}>
                <option value="1">7.1</option>
                <option value="2">7.2</option>
                <option value="3">7.3</option>
                <option value="4">7.4</option>
                <option value="5">7.5</option>
                <option value="6">7.6</option>
                <option value="7">7.7</option>
                <option value="8">7.8</option>
                <option value="9">7.9</option>
                <option value="10">7.10</option> 
                <option value="11">7.11</option> 
                <option value="12">7.12</option>
                <option value="13">7.13</option>
                <option value="14">7.14</option>
                <option value="15">7.15</option>
                <option value="16">7.16</option>
                <option value="17">7.17</option>
                <option value="18">7.18</option>
                <option value="19">7.19</option>
                <option value="20">7.20</option>
                <option value="21">7.21</option>
                <option value="22">7.22</option>
                <option value="23">7.23</option> 
                <option value="24">7.24</option>
                <option value="25">7.25</option>
                <option value="26">7.26</option>
                <option value="27">7.27</option>
                <option value="28">7.28</option>
                <option value="29">7.29</option>
                <option value="30">7.30</option>
                <option value="31">7.31</option>
              </select>
            </div>
            <div style={{marginBottom:'20px'}}>
              <p style={{fontWeight:'bold',marginBottom:'8px'}}>time</p>
              <select 
                value={taskTime}
                onChange={(e) => setTaskTime(e.target.value)}
                style={{ padding:'8px',fontSize:'1rem',borderRadius:'6px',width:'100%'}}>
                <option value="8">8:00---9:00</option>
                <option value="9">9:00---10:00</option>
                <option value="10">10:00---11:00</option>
                <option value="11">11:00---12:00</option>
                <option value="12">12:00---13:00</option>
                <option value="13">13:00---14:00</option>
                <option value="14">14:00---15:00</option>
                <option value="15">15:00---16:00</option>
                <option value="16">16:00---17:00</option>
                <option value="17">17:00---18:00</option>
                <option value="18">18:00---19:00</option>
                <option value="19">19:00---20:00</option>
                <option value="20">20:00---21:00</option>
                <option value="21">21:00---22:00</option>
                <option value="22">22:00---23:00</option>
                <option value="23">23:00---24:00</option>
              </select>
            </div>
            <div style={{marginBottom:'20px'}}>
              <p style={{fontWeight:'bold',marginBottom:'8px'}}>note</p>
              <input
                type='text'
                value={taskNote}
                onChange={(e) => setTaskNote(e.target.value)}
                placeholder="近期使用情况"
                style={{padding:'8px',fontSize:'1rem',borderRadius:'6px',width:'100%',border: '1px solid #ccc'}}
              />
            </div>
            <div style={{display:'flex',gap:'10px',justifyContent: 'center',alignItems:'center'}}>
              <button
              onClick={() =>{
                const newTask = {
                  type: taskType,
                  day:taskDay,
                  time:taskTime,
                  note:taskNote
                };
                const updatedTasks =[...tasks,newTask];
                setTasks(updatedTasks);
                localStorage.setItem('seehair-tasks-july',JSON.stringify(updatedTasks));
                setShowForm(false);
              }}
              style={{border:'none', borderRadius: '10px',padding:'8px 16px',cursor:'pointer',backgroundColor:'#71d1fc',color:'white'}}
              
            >
              makesure
            </button>
            <button 
            onClick={() => setShowForm(false)}
            style={{border:'none', borderRadius: '10px',padding:'8px 16px',cursor:'pointer',backgroundColor:'#71d1fc',color:'white'}}
              >
              close
            </button>
            </div>
          </div>

        </div>
      )}
      {
        viewingTask && (
          <div style={{
          position:'fixed',top:0,left:0,right:0,bottom:0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',justifyContent: 'center',alignItems:'center'}}>
            <div style={{backgroundColor:'white',padding:'30px',borderRadius:'10px',width: '300px'}}>
              <h3 style={{marginTop:0}}>
                {viewingTask.type === 'ointment' ? 'ointment' : 'wash'}
              </h3>
              <p><strong>date:</strong>June. {viewingTask.day}</p>
              <p><strong>time:</strong>{parseInt(viewingTask.time)}:00---{parseInt(viewingTask.time)+1}:00</p>
              <p><strong>note:</strong>{viewingTask.note || '无'}</p>
              <button 
                onClick={() => {
                  const updatedTasks = tasks.filter((t, i) => i !== tasks.indexOf(viewingTask));
                  setTasks(updatedTasks);
                  localStorage.setItem('seehair-tasks-july', JSON.stringify(updatedTasks));
                  setViewingTask(null);
                }}
                style={{ border:'none', borderRadius: '10px', padding:'8px 16px', cursor:'pointer', backgroundColor:'#ff8282', color:'white', marginRight: '10px' }}
              >
                delete
              </button>
              <button 
            onClick={() => setViewingTask(null)}
            style={{border:'none', borderRadius: '10px',padding:'8px 16px',cursor:'pointer',backgroundColor:'#71d1fc',color:'white'}}
              >
              close
            </button>
            </div>
          </div>
        )
      }
      <div style={{ display: 'flex', gap: '20px',fontSize: '2rem',justifyContent: 'center'}}>
        <div style={{display: 'flex',flexDirection: 'column', alignItems:'center'}}>{/* alignItems 只有在 display: 'flex' 下才能生效*/}
          
          <div style={{ fontWeight: 'bold', marginBottom: '0px',color:'#8ad9fc'}}>Monday</div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}></div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>6
                        {tasks.filter(t =>t.day === '6').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                  {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>13           
            {tasks.filter(t =>t.day === '13').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}</div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>20           
            {tasks.filter(t =>t.day === '20').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                  {t.time}:00
              </div>
            ))}</div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>27
            {tasks.filter(t =>t.day === '27').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}></div>
        </div>
        <div style={{display: 'flex',flexDirection: 'column', alignItems:'center'}}>
          
          <div style={{ fontWeight: 'bold', marginBottom: '0px',color:'#8ad9fc'}}>Tuesday</div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>7
                        {tasks.filter(t =>t.day === '7').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>14
                        {tasks.filter(t =>t.day === '14').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                  {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>21
                        {tasks.filter(t =>t.day === '21').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>28
                        {tasks.filter(t =>t.day === '28').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                  {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}></div>
        </div>
        <div style={{display: 'flex',flexDirection: 'column', alignItems:'center'}}>
          
          <div style={{ fontWeight: 'bold', marginBottom: '0px',color:'#8ad9fc'}}>Wednesday</div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>1
                        {tasks.filter(t =>t.day === '1').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                  {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>8
                        {tasks.filter(t =>t.day === '8').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>15
                        {tasks.filter(t =>t.day === '15').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>22
                        {tasks.filter(t =>t.day === '22').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>29
                        {tasks.filter(t =>t.day === '29').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                {t.time}:00
              </div>
            ))}</div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}></div>
        </div>
        <div style={{display: 'flex',flexDirection: 'column', alignItems:'center'}}>
          
          <div style={{ fontWeight: 'bold', marginBottom: '0px',color:'#8ad9fc'}}>Thursday</div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>2
                        {tasks.filter(t =>t.day === '2').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                  {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>9
                        {tasks.filter(t =>t.day === '9').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>16
                        {tasks.filter(t =>t.day === '16').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>23
                        {tasks.filter(t =>t.day === '23').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>30
                        {tasks.filter(t =>t.day === '30').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}></div>
        </div>
        <div style={{display: 'flex',flexDirection: 'column', alignItems:'center'}}>
          
          <div style={{ fontWeight: 'bold', marginBottom: '0px',color:'#8ad9fc'}}>Friday</div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>3
                        {tasks.filter(t =>t.day === '3').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                  {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>10
                        {tasks.filter(t =>t.day === '10').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>17
                        {tasks.filter(t =>t.day === '17').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>24
                        {tasks.filter(t =>t.day === '24').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                  {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>31
                        {tasks.filter(t =>t.day === '31').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                {t.time}:00
              </div>
            ))}</div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}></div>
        </div>
        <div style={{display: 'flex',flexDirection: 'column', alignItems:'center'}}>
          
          <div style={{ fontWeight: 'bold', marginBottom: '0px',color:'#8ad9fc'}}>Saturday</div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>4
                        {tasks.filter(t =>t.day === '4').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>11
                        {tasks.filter(t =>t.day === '11').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>18
                        {tasks.filter(t =>t.day === '18').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                  {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>25
                        {tasks.filter(t =>t.day === '25').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}></div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}></div>
        </div>
        <div style={{display: 'flex',flexDirection: 'column', alignItems:'center'}}>
          
          <div style={{ fontWeight: 'bold', marginBottom: '0px',color:'#8ad9fc'}}>Sunday</div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>5
                        {tasks.filter(t =>t.day === '5').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
               {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>12
                        {tasks.filter(t =>t.day === '12').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>19
                        {tasks.filter(t =>t.day === '19').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                  {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}>26
                        {tasks.filter(t =>t.day === '26').map((t,i) => (
              <div key={i} onClick={() =>setViewingTask(t)}style={{ fontSize: '0.7rem', backgroundColor: t.type === 'ointment' ? '#C8E6C9' : '#BBDEFB', padding: '2px 4px', borderRadius: '4px', marginTop: '4px',cursor:'pointer'}}>
                 {t.time}:00
              </div>
            ))}
          </div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}></div>
          <div style={{border: '2px solid #d5f1fe', borderRadius: '10px', padding: '15px', minHeight: '150px', width: '120px',fontSize: '1.5rem'}}></div>
        </div>

      </div>
      <a href="/"
      style={{textDecoration:'none',display: 'inline-block',marginTop:'20px',border:'none', borderRadius: '10px',padding:'8px 16px',cursor:'pointer',backgroundColor:'#a3e1fd',color:'white'}}
      >June</a>
    </div>
  )
}