import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api'; // Axios instance
import { convertToBase64 } from '../../utils/fileHelpers';
import { toast } from 'react-toastify';
import { FaUserPlus, FaUniversity, FaUserFriends, FaIdCard, FaDumbbell } from 'react-icons/fa';
import '../../assets/styles/auth.css'; // Reusing auth styles

const Register = () => {
  const navigate = useNavigate();
  
  // --- State Management ---
  const [memberType, setMemberType] = useState('university'); // 'university' or 'external'
  const [generatedId, setGeneratedId] = useState('Fetching...');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form Data State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    gender: '',
    membershipType: 'Monthly',
    uniID: '',
    department: '',
    nationalID: '',
    address: ''
  });

  // --- 1. Generate Gym ID on Load & Type Change ---
  useEffect(() => {
    const generateId = async () => {
      try {
        const res = await api.get('/users');
        const count = res.data.length + 1;
        const year = new Date().getFullYear();
        const prefix = memberType === 'university' ? 'DBU' : 'EXT';
        // Pad with zeros (e.g., 0005)
        const paddedCount = String(count).padStart(4, '0');
        setGeneratedId(`${prefix}-${year}-${paddedCount}`);
      } catch (error) {
        console.error("ID Generation Error", error);
        setGeneratedId("ERROR");
      }
    };
    generateId();
  }, [memberType]); // Re-run when memberType changes

  // --- 2. Handle Input Changes ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // --- 3. Handle Form Submit ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // A. Handle Image
      const fileInput = document.getElementById('profileImage');
      let base64Image = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFhAJ/wlseKgAAAABJRU5ErkJggg=="; // Default
      
      if (fileInput.files.length > 0) {
        base64Image = await convertToBase64(fileInput.files[0]);
      }

      // B. Calculate Expiry
      const calculateExpiry = (type) => {
        const date = new Date();
        if (type === 'Monthly') date.setMonth(date.getMonth() + 1);
        else if (type === '3Months') date.setMonth(date.getMonth() + 3);
        else if (type === '6Months') date.setMonth(date.getMonth() + 6);
        else if (type === '1Year') date.setFullYear(date.getFullYear() + 1);
        return date.toISOString().split('T')[0];
      };

      // C. Construct User Object
      const newUser = {
        role: "user",
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        gender: formData.gender,
        profileImage: base64Image,
        
        isUniversityMember: memberType === 'university',
        universityId: memberType === 'university' ? formData.uniID : null,
        department: memberType === 'university' ? formData.department : null,
        
        nationalId: memberType === 'external' ? formData.nationalID : null,
        address: memberType === 'external' ? formData.address : null,
        
        membershipId: generatedId,
        discountPercentage: memberType === 'university' ? 20 : 0,
        membershipType: formData.membershipType,
        membershipStatus: "active",
        joinDate: new Date().toISOString().split('T')[0],
        expiryDate: calculateExpiry(formData.membershipType),
        paymentStatus: "Paid"
      };

      // D. Send to API
      await api.post('/users', newUser);
      
      toast.success(`Registration Successful! ID: ${generatedId}`);
      navigate('/login');

    } catch (error) {
      console.error(error);
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper py-5">
      <div className="auth-card" style={{ maxWidth: '800px' }}> {/* Wider card for register */}
        
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="h3 fw-bold"><span className="text-info"><FaDumbbell className="me-2" />DBU</span> Registration</h1>
        </div>

        {/* Member Type Toggles */}
        <div className="d-flex gap-3 mb-4">
          <button 
            type="button"
            className={`btn flex-grow-1 ${memberType === 'university' ? 'btn-info text-white' : 'btn-outline-secondary'}`}
            onClick={() => setMemberType('university')}
          >
            <FaUniversity className="me-2" /> University Member
          </button>
          <button 
            type="button"
            className={`btn flex-grow-1 ${memberType === 'external' ? 'btn-info text-white' : 'btn-outline-secondary'}`}
            onClick={() => setMemberType('external')}
          >
            <FaUserFriends className="me-2" /> External Member
          </button>
        </div>

        {/* ID Badge */}
        <div className="alert alert-secondary d-flex justify-content-between align-items-center mb-4">
          <span><FaIdCard className="me-2" /> Generated Gym ID:</span>
          <span className="fw-bold font-monospace fs-5">{generatedId}</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            
            {/* Common Fields */}
            <div className="col-md-6">
              <label className="form-label">Full Name <span className="text-danger">*</span></label>
              <input type="text" className="form-control" id="fullName" required onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Email <span className="text-danger">*</span></label>
              <input type="email" className="form-control" id="email" required onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Phone <span className="text-danger">*</span></label>
              <input type="tel" className="form-control" id="phone" required onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <label className="form-label">Password <span className="text-danger">*</span></label>
              <input type="password" className="form-control" id="password" required onChange={handleChange} />
            </div>

            {/* Profile & Gender */}
            <div className="col-md-6">
              <label className="form-label">Gender <span className="text-danger">*</span></label>
              <select className="form-select" id="gender" required onChange={handleChange} defaultValue="">
                <option value="" disabled>Select...</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label">Profile Picture</label>
              <input type="file" className="form-control" id="profileImage" accept="image/*" />
            </div>

            <div className="col-12">
              <label className="form-label">Membership Plan <span className="text-danger">*</span></label>
              <select className="form-select" id="membershipType" required onChange={handleChange}>
                <option value="Monthly">Monthly</option>
                <option value="3Months">3 Months</option>
                <option value="6Months">6 Months</option>
                <option value="1Year">1 Year</option>
              </select>
            </div>

            <hr className="my-3" />

            {/* CONDITIONAL FIELDS */}
            {memberType === 'university' ? (
              <>
                <h5 className="text-info fs-6">University Details</h5>
                <div className="col-md-6">
                  <label className="form-label">Student/Staff ID <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" id="uniID" required onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Department <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" id="department" required onChange={handleChange} />
                </div>
              </>
            ) : (
              <>
                <h5 className="text-info fs-6">External Details</h5>
                <div className="col-md-6">
                  <label className="form-label">National ID / Passport <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" id="nationalID" required onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Address <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" id="address" required onChange={handleChange} />
                </div>
              </>
            )}

            <div className="col-12 mt-4">
              <button type="submit" className="btn btn-info w-100 fw-bold" disabled={isSubmitting}>
                {isSubmitting ? 'Registering...' : <span><FaUserPlus className="me-2"/> Register Member</span>}
              </button>
            </div>

            <div className="text-center mt-3">
              <p className="mb-0 text-muted">
                Already a member? <Link to="/login" className="auth-link fw-bold">Login here</Link>
              </p>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;