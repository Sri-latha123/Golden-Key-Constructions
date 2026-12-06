const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '..', 'data', 'defaultSeedData.json');

let store = {
  projects: [],
  inquiries: [],
  stats: {}
};

// Load initial seed data
try {
  if (fs.existsSync(dataFilePath)) {
    const raw = fs.readFileSync(dataFilePath, 'utf8');
    store = JSON.parse(raw);
  }
} catch (e) {
  console.error('Error loading default seed data:', e);
}

const fallbackStore = {
  getProjects: (filter = {}) => {
    let list = [...(store.projects || [])];
    if (filter.category && filter.category !== 'all') {
      list = list.filter(p => p.category === filter.category);
    }
    if (filter.featured === 'true' || filter.featured === true) {
      list = list.filter(p => p.featured);
    }
    return list;
  },
  getProjectById: (id) => {
    return (store.projects || []).find(p => p.id === id || p._id === id);
  },
  createProject: (data) => {
    const newProject = {
      id: 'proj-' + Date.now(),
      _id: 'proj-' + Date.now(),
      createdAt: new Date().toISOString(),
      featured: false,
      ...data
    };
    store.projects.unshift(newProject);
    return newProject;
  },
  updateProject: (id, data) => {
    const index = (store.projects || []).findIndex(p => p.id === id || p._id === id);
    if (index !== -1) {
      store.projects[index] = { ...store.projects[index], ...data };
      return store.projects[index];
    }
    return null;
  },
  deleteProject: (id) => {
    const index = (store.projects || []).findIndex(p => p.id === id || p._id === id);
    if (index !== -1) {
      const removed = store.projects.splice(index, 1);
      return removed[0];
    }
    return null;
  },
  getInquiries: () => {
    return store.inquiries || [];
  },
  createInquiry: (data) => {
    const newInq = {
      id: 'inq-' + Date.now(),
      _id: 'inq-' + Date.now(),
      createdAt: new Date().toISOString(),
      status: 'New',
      ...data
    };
    store.inquiries.unshift(newInq);
    return newInq;
  },
  updateInquiryStatus: (id, status) => {
    const index = (store.inquiries || []).findIndex(i => i.id === id || i._id === id);
    if (index !== -1) {
      store.inquiries[index].status = status;
      return store.inquiries[index];
    }
    return null;
  },
  deleteInquiry: (id) => {
    const index = (store.inquiries || []).findIndex(i => i.id === id || i._id === id);
    if (index !== -1) {
      return store.inquiries.splice(index, 1)[0];
    }
    return null;
  },
  getStats: () => {
    const totalProjects = store.projects.length;
    const solarProjects = store.projects.filter(p => p.category === 'solar').length;
    const govtProjects = store.projects.filter(p => p.category === 'govt').length;
    const constructionProjects = store.projects.filter(p => p.category === 'construction').length;
    const totalInquiries = store.inquiries.length;
    return {
      totalProjects,
      solarProjects,
      govtProjects,
      constructionProjects,
      totalInquiries,
      totalSolarKW: store.stats?.totalSolarKW || '3,450 kW+',
      govtTendersExecuted: store.stats?.govtTendersExecuted || '28+',
      civilSqFtBuilt: store.stats?.civilSqFtBuilt || '6,50,000+ sq.ft',
      carbonOffsetTons: store.stats?.carbonOffsetTons || '4,200 Tons',
      satisfiedClients: store.stats?.satisfiedClients || '350+'
    };
  }
};

module.exports = fallbackStore;
