import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/firebase';
import { collection, getDocs, query, where, onSnapshot, doc, getDoc } from 'firebase/firestore';
import Navbar from '../components/Navbar';
import './Dashboard.css';

const Dashboard = () => {
  const { currentUser, userProfile } = useAuth();
  const [stats, setStats] = useState({
    totalMatches: 0,
    activeChats: 0,
    networkSize: 0,
    jobCount: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    if (!currentUser) return;

    const loadData = async () => {
      // Network Size
      const usersSnap = await getDocs(collection(db, 'users'));
      
      // Job Opportunities
      const jobsQuery = query(collection(db, 'posts'), where('postType', '==', 'job'));
      const jobsSnap = await getDocs(jobsQuery);

      setStats(prev => ({
        ...prev,
        networkSize: usersSnap.size,
        jobCount: jobsSnap.size
      }));

      // Real-time connections
      const connRef = collection(db, 'connections');
      const unsubscribe = onSnapshot(connRef, async (snap) => {
        let matchesCount = 0;
        let lastMatched = null;

        snap.forEach(c => {
          const data = c.data();
          if (data.from === currentUser.uid || data.to === currentUser.uid) {
            const otherUid = data.from === currentUser.uid ? data.to : data.from;
            if (!lastMatched || data.createdAt?.seconds > lastMatched.createdAt?.seconds) {
              lastMatched = { uid: otherUid, createdAt: data.createdAt };
            }
            matchesCount++;
          }
        });

        setStats(prev => ({ ...prev, totalMatches: matchesCount }));

        if (lastMatched) {
          const userSnap = await getDoc(doc(db, 'users', lastMatched.uid));
          const userName = userSnap.exists() ? userSnap.data().fullname : 'Unknown';
          setRecentActivity([`Last connected via Matching: ${userName}`]);
        }
      });

      return () => unsubscribe();
    };

    loadData();
  }, [currentUser]);

  return (
    <div>
      <Navbar />
      <div className="dashboard">
        <div className="welcome">Welcome back, {userProfile?.fullname}!</div>
        <div className="sub-text">Ready to connect with amazing {userProfile?.accountType === 'student' ? 'Alumni' : 'Students'}?</div>

        <div className="cards">
          <div className="card">
            <i className="fa fa-heart"></i>
            <h3>Total Matches</h3>
            <p>{stats.totalMatches}</p>
          </div>
          <div className="card">
            <i className="fa fa-comments"></i>
            <h3>Active Chats</h3>
            <p>{stats.activeChats}</p>
          </div>
          <div className="card">
            <i className="fa fa-users"></i>
            <h3>Network Size</h3>
            <p>{stats.networkSize}</p>
          </div>
          <div className="card">
            <i className="fa fa-briefcase"></i>
            <h3>Job Opportunities</h3>
            <p>{stats.jobCount}</p>
          </div>
        </div>

        <div className="sections">
          <div className="section">
            <h3>Quick Actions</h3>
            <ul>
              <li onClick={() => window.location.href='/matching'}>
                <i className="fa fa-search"></i> Find {userProfile?.accountType === 'student' ? 'Mentor' : 'Student'}
              </li>
              <li onClick={() => window.location.href='/messages'}>
                <i className="fa fa-envelope"></i> View Messages
              </li>
              <li onClick={() => window.location.href='/profile'}>
                <i className="fa fa-user"></i> Profile
              </li>
              <li onClick={() => window.location.href='/login'}>
                <i className="fa fa-sign-out-alt"></i> Logout
              </li>
            </ul>
          </div>
          <div className="section">
            <h3>Recent Activity</h3>
            <ul>
              {recentActivity.length > 0 ? (
                recentActivity.map((activity, index) => (
                  <li key={index}>{activity}</li>
                ))
              ) : (
                <li>No recent activity</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;