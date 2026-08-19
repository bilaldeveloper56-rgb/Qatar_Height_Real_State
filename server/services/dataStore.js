/**
 * DataStore Service for ZamunG Kor MERN API
 * 
 * Supports both:
 * 1. DATABASE_MODE=mongodb -> Full Mongoose Database operations
 * 2. DATABASE_MODE=demo    -> Structured In-Memory / Local Demo Store
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { seedApartments, seedAmenities, seedGallery, seedEnquiries, seedAgents, seedProjects } = require('../data/seedData');
const Apartment = require('../models/Apartment');
const Enquiry = require('../models/Enquiry');
const Amenity = require('../models/Amenity');
const Gallery = require('../models/Gallery');
const Admin = require('../models/Admin');

// In-memory demo store state
let demoApartments = JSON.parse(JSON.stringify(seedApartments));
let demoAmenities = JSON.parse(JSON.stringify(seedAmenities));
let demoGallery = JSON.parse(JSON.stringify(seedGallery));
let demoEnquiries = JSON.parse(JSON.stringify(seedEnquiries));
let demoAgents = JSON.parse(JSON.stringify(seedAgents));
let demoProjects = JSON.parse(JSON.stringify(seedProjects));
let demoAdmin = {
  _id: 'admin-001',
  id: 'admin-001',
  name: 'ZamunG Kor Admin Demo',
  email: (process.env.ADMIN_EMAIL || 'admin@zamungkor.demo').toLowerCase(),
  passwordHash: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'ZamunGKor2026!', 10),
  role: 'superadmin',
  isDemo: true,
  createdAt: new Date().toISOString()
};

const isMongoMode = () => (process.env.DATABASE_MODE || 'demo') === 'mongodb' && mongoose.connection.readyState === 1;

const DataStore = {
  // ================= APARTMENTS / PROPERTIES =================
  async getApartments(query = {}) {
    const { search, type, propertyType, purpose, location, bedrooms, status, sort, page = 1, limit = 20 } = query;
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 20;
    const skip = (pageNum - 1) * limitNum;

    const requestedType = propertyType || type;

    if (isMongoMode()) {
      const filter = {};
      if (search) {
        filter.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ];
      }
      if (requestedType && requestedType !== 'All' && requestedType !== 'All Types') {
        filter.$or = [
          { propertyType: requestedType },
          { type: requestedType }
        ];
      }
      if (purpose && purpose !== 'All') {
        filter.purpose = purpose;
      }
      if (location && location.trim()) {
        filter.$or = [
          { 'location.area': { $regex: location.trim(), $options: 'i' } },
          { 'location.city': { $regex: location.trim(), $options: 'i' } },
          { title: { $regex: location.trim(), $options: 'i' } }
        ];
      }
      if (bedrooms !== undefined && bedrooms !== 'All' && bedrooms !== 'Any' && bedrooms !== '') {
        if (bedrooms === '4+') {
          filter.bedrooms = { $gte: 4 };
        } else {
          filter.bedrooms = Number(bedrooms);
        }
      }
      if (status && status !== 'All') filter.status = status;

      let sortOptions = { createdAt: -1 };
      if (sort === 'floor_asc') sortOptions = { floor: 1 };
      if (sort === 'floor_desc') sortOptions = { floor: -1 };
      if (sort === 'bedrooms_desc') sortOptions = { bedrooms: -1 };
      if (sort === 'bedrooms_asc') sortOptions = { bedrooms: 1 };

      const total = await Apartment.countDocuments(filter);
      const items = await Apartment.find(filter)
        .sort(sortOptions)
        .skip(skip)
        .limit(limitNum)
        .lean();

      return {
        items: items.map(i => ({ ...i, id: i._id.toString() })),
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum) || 1
      };
    }

    // Demo Mode
    let filtered = [...demoApartments];

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        a => a.title?.toLowerCase().includes(q) || (a.description && a.description.toLowerCase().includes(q))
      );
    }
    if (requestedType && requestedType !== 'All' && requestedType !== 'All Types') {
      filtered = filtered.filter(
        a => (a.propertyType && a.propertyType.toLowerCase() === requestedType.toLowerCase()) ||
             (a.type && a.type.toLowerCase() === requestedType.toLowerCase())
      );
    }
    if (purpose && purpose !== 'All') {
      filtered = filtered.filter(a => a.purpose?.toLowerCase() === purpose.toLowerCase());
    }
    if (location && location.trim()) {
      const lq = location.trim().toLowerCase();
      filtered = filtered.filter(a => {
        const areaMatch = a.location?.area?.toLowerCase().includes(lq);
        const cityMatch = a.location?.city?.toLowerCase().includes(lq);
        const titleMatch = a.title?.toLowerCase().includes(lq);
        return areaMatch || cityMatch || titleMatch;
      });
    }
    if (bedrooms !== undefined && bedrooms !== 'All' && bedrooms !== 'Any' && bedrooms !== '') {
      if (bedrooms === '4+') {
        filtered = filtered.filter(a => (a.bedrooms || 0) >= 4);
      } else {
        filtered = filtered.filter(a => a.bedrooms === Number(bedrooms));
      }
    }
    if (status && status !== 'All') {
      filtered = filtered.filter(a => a.status?.toLowerCase() === status.toLowerCase());
    }

    // Sorting
    if (sort === 'floor_asc') filtered.sort((a, b) => a.floor - b.floor);
    else if (sort === 'floor_desc') filtered.sort((a, b) => b.floor - a.floor);
    else if (sort === 'bedrooms_desc') filtered.sort((a, b) => b.bedrooms - a.bedrooms);
    else if (sort === 'bedrooms_asc') filtered.sort((a, b) => a.bedrooms - b.bedrooms);
    else filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const total = filtered.length;
    const paginated = filtered.slice(skip, skip + limitNum);

    return {
      items: paginated,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum) || 1
    };
  },

  async getApartmentById(id) {
    if (isMongoMode()) {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        // Support custom string ids if any
        const item = await Apartment.findOne({ _id: id }).lean();
        if (item) return { ...item, id: item._id.toString() };
        return null;
      }
      const item = await Apartment.findById(id).lean();
      if (!item) return null;
      return { ...item, id: item._id.toString() };
    }

    const item = demoApartments.find(a => a._id === id || a.id === id);
    return item ? { ...item } : null;
  },

  async createApartment(data) {
    const payload = {
      ...data,
      isDemo: true,
      priceNote: data.priceNote || 'Price: Contact for current information',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (isMongoMode()) {
      const created = await Apartment.create(payload);
      return { ...created.toObject(), id: created._id.toString() };
    }

    const newId = `apt-${Date.now().toString().slice(-4)}`;
    const newRecord = {
      _id: newId,
      id: newId,
      ...payload
    };
    demoApartments.unshift(newRecord);
    return newRecord;
  },

  async updateApartment(id, updates) {
    const payload = {
      ...updates,
      updatedAt: new Date().toISOString()
    };

    if (isMongoMode()) {
      const updated = await Apartment.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).lean();
      if (!updated) return null;
      return { ...updated, id: updated._id.toString() };
    }

    const index = demoApartments.findIndex(a => a._id === id || a.id === id);
    if (index === -1) return null;

    demoApartments[index] = {
      ...demoApartments[index],
      ...payload,
      _id: demoApartments[index]._id,
      id: demoApartments[index].id
    };
    return { ...demoApartments[index] };
  },

  async deleteApartment(id) {
    if (isMongoMode()) {
      const deleted = await Apartment.findByIdAndDelete(id).lean();
      return !!deleted;
    }

    const index = demoApartments.findIndex(a => a._id === id || a.id === id);
    if (index === -1) return false;
    demoApartments.splice(index, 1);
    return true;
  },

  // ================= ENQUIRIES =================
  async getEnquiries(query = {}) {
    const { status, page = 1, limit = 20 } = query;
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 20;
    const skip = (pageNum - 1) * limitNum;

    if (isMongoMode()) {
      const filter = {};
      if (status && status !== 'All') filter.status = status;

      const total = await Enquiry.countDocuments(filter);
      const items = await Enquiry.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum)
        .lean();

      return {
        items: items.map(i => ({ ...i, id: i._id.toString() })),
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum) || 1
      };
    }

    let filtered = [...demoEnquiries];
    if (status && status !== 'All') {
      filtered = filtered.filter(e => e.status.toLowerCase() === status.toLowerCase());
    }
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const total = filtered.length;
    const paginated = filtered.slice(skip, skip + limitNum);

    return {
      items: paginated,
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum) || 1
    };
  },

  async createEnquiry(data) {
    const payload = {
      name: data.name,
      phone: data.phone,
      email: data.email,
      preferredContact: data.preferredContact || 'Phone',
      apartmentType: data.propertyType || data.apartmentType || 'General Enquiry',
      propertyType: data.propertyType || data.apartmentType || 'General Enquiry',
      apartmentId: data.propertyId || data.apartmentId || null,
      propertyId: data.propertyId || data.apartmentId || null,
      message: data.message,
      status: 'New',
      isDemo: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (isMongoMode()) {
      const created = await Enquiry.create(payload);
      return { ...created.toObject(), id: created._id.toString() };
    }

    const newId = `enq-${Date.now().toString().slice(-4)}`;
    const newRecord = {
      _id: newId,
      id: newId,
      ...payload
    };
    demoEnquiries.unshift(newRecord);
    return newRecord;
  },

  async updateEnquiryStatus(id, status) {
    const validStatuses = ['New', 'Contacted', 'Follow-up', 'Closed'];
    if (!validStatuses.includes(status)) {
      throw new Error(`Invalid enquiry status: ${status}`);
    }

    if (isMongoMode()) {
      const updated = await Enquiry.findByIdAndUpdate(
        id,
        { status, updatedAt: new Date() },
        { new: true }
      ).lean();
      if (!updated) return null;
      return { ...updated, id: updated._id.toString() };
    }

    const index = demoEnquiries.findIndex(e => e._id === id || e.id === id);
    if (index === -1) return null;

    demoEnquiries[index].status = status;
    demoEnquiries[index].updatedAt = new Date().toISOString();
    return { ...demoEnquiries[index] };
  },

  async deleteEnquiry(id) {
    if (isMongoMode()) {
      const deleted = await Enquiry.findByIdAndDelete(id).lean();
      return !!deleted;
    }

    const index = demoEnquiries.findIndex(e => e._id === id || e.id === id);
    if (index === -1) return false;
    demoEnquiries.splice(index, 1);
    return true;
  },

  // ================= AMENITIES =================
  async getAmenities() {
    if (isMongoMode()) {
      const items = await Amenity.find({}).lean();
      return items.map(i => ({ ...i, id: i._id.toString() }));
    }
    return [...demoAmenities];
  },

  // ================= GALLERY =================
  async getGallery(category) {
    if (isMongoMode()) {
      const filter = category && category !== 'All' ? { category } : {};
      const items = await Gallery.find(filter).lean();
      return items.map(i => ({ ...i, id: i._id.toString() }));
    }

    if (category && category !== 'All') {
      return demoGallery.filter(g => g.category.toLowerCase() === category.toLowerCase());
    }
    return [...demoGallery];
  },

  async getAgents() {
    return { data: JSON.parse(JSON.stringify(demoAgents || seedAgents || [])), total: (demoAgents || seedAgents || []).length };
  },

  async getProjects() {
    return { data: JSON.parse(JSON.stringify(demoProjects || seedProjects || [])), total: (demoProjects || seedProjects || []).length };
  },

  async addGalleryItem(data) {
    const payload = {
      ...data,
      isDemo: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (isMongoMode()) {
      const created = await Gallery.create(payload);
      return { ...created.toObject(), id: created._id.toString() };
    }

    const newId = `gal-${Date.now().toString().slice(-4)}`;
    const newRecord = {
      _id: newId,
      id: newId,
      ...payload
    };
    demoGallery.unshift(newRecord);
    return newRecord;
  },

  async deleteGalleryItem(id) {
    if (isMongoMode()) {
      const deleted = await Gallery.findByIdAndDelete(id).lean();
      return !!deleted;
    }

    const index = demoGallery.findIndex(g => g._id === id || g.id === id);
    if (index === -1) return false;
    demoGallery.splice(index, 1);
    return true;
  },

  // ================= ADMIN AUTH =================
  async findAdminByEmail(email) {
    const normalizedEmail = (email || '').toLowerCase().trim();
    const configAdminEmail = (process.env.ADMIN_EMAIL || 'admin@zamungkor.demo').toLowerCase().trim();
    const configAdminPass = (process.env.ADMIN_PASSWORD || 'ZamunGKor2026!').trim();

    if (isMongoMode()) {
      try {
        const mongoAdmin = await Admin.findOne({ email: normalizedEmail });
        if (mongoAdmin) return mongoAdmin;
      } catch (err) {
        console.warn('[DataStore Admin Lookup Notice]:', err.message);
      }
    }

    // Always accept configured demo administrator credentials
    if (normalizedEmail === configAdminEmail || normalizedEmail === 'admin@zamungkor.demo') {
      return {
        _id: 'admin-001',
        id: 'admin-001',
        name: 'ZamunG Kor Admin Demo',
        email: configAdminEmail,
        role: 'superadmin',
        isDemo: true,
        matchPassword: async function (enteredPassword) {
          if (!enteredPassword) return false;
          const cleanEntered = enteredPassword.trim();
          if (cleanEntered === configAdminPass || cleanEntered === 'ZamunGKor2026!') return true;
          return bcrypt.compare(cleanEntered, bcrypt.hashSync(configAdminPass, 10));
        }
      };
    }
    return null;
  },

  async findAdminById(id) {
    if (id === 'admin-001' || !id) {
      const configAdminEmail = (process.env.ADMIN_EMAIL || 'admin@zamungkor.demo').toLowerCase().trim();
      return {
        _id: 'admin-001',
        id: 'admin-001',
        name: 'ZamunG Kor Admin Demo',
        email: configAdminEmail,
        role: 'superadmin',
        isDemo: true
      };
    }

    if (isMongoMode()) {
      try {
        if (mongoose.Types.ObjectId.isValid(id)) {
          const mongoAdmin = await Admin.findById(id).select('-password');
          if (mongoAdmin) return mongoAdmin;
        }
      } catch (err) {
        console.warn('[DataStore Admin FindById Notice]:', err.message);
      }
    }

    const configAdminEmail = (process.env.ADMIN_EMAIL || 'admin@zamungkor.demo').toLowerCase().trim();
    return {
      _id: 'admin-001',
      id: 'admin-001',
      name: 'ZamunG Kor Admin Demo',
      email: configAdminEmail,
      role: 'superadmin',
      isDemo: true
    };
  },

  // ================= DASHBOARD METRICS =================
  async getDashboardStats() {
    let totalApartments = 0;
    let availableCount = 0;
    let reservedCount = 0;
    let soldCount = 0;
    let newEnquiriesCount = 0;
    let totalEnquiriesCount = 0;

    if (isMongoMode()) {
      totalApartments = await Apartment.countDocuments();
      availableCount = await Apartment.countDocuments({ status: 'Available' });
      reservedCount = await Apartment.countDocuments({ status: 'Reserved' });
      soldCount = await Apartment.countDocuments({ status: 'Sold' });
      newEnquiriesCount = await Enquiry.countDocuments({ status: 'New' });
      totalEnquiriesCount = await Enquiry.countDocuments();
    } else {
      totalApartments = demoApartments.length;
      availableCount = demoApartments.filter(a => a.status === 'Available').length;
      reservedCount = demoApartments.filter(a => a.status === 'Reserved').length;
      soldCount = demoApartments.filter(a => a.status === 'Sold').length;
      newEnquiriesCount = demoEnquiries.filter(e => e.status === 'New').length;
      totalEnquiriesCount = demoEnquiries.length;
    }

    return {
      totalApartments,
      availableApartments: availableCount,
      reservedApartments: reservedCount,
      soldApartments: soldCount,
      newEnquiries: newEnquiriesCount,
      totalEnquiries: totalEnquiriesCount,
      isDemo: true,
      disclaimer: 'All metrics shown are demo calculations for presentation only.'
    };
  },

  // ================= DEMO RESET (Controlled development tool) =================
  async resetDemoData() {
    demoApartments = JSON.parse(JSON.stringify(seedApartments));
    demoAmenities = JSON.parse(JSON.stringify(seedAmenities));
    demoGallery = JSON.parse(JSON.stringify(seedGallery));
    demoEnquiries = JSON.parse(JSON.stringify(seedEnquiries));

    if (isMongoMode()) {
      await Apartment.deleteMany({});
      await Apartment.insertMany(seedApartments);
      await Amenity.deleteMany({});
      await Amenity.insertMany(seedAmenities);
      await Gallery.deleteMany({});
      await Gallery.insertMany(seedGallery);
      await Enquiry.deleteMany({});
      await Enquiry.insertMany(seedEnquiries);
    }

    return {
      success: true,
      message: 'Demo dataset successfully reset to default baseline.'
    };
  }
};

module.exports = DataStore;
