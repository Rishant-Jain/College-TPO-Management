import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function StudentProfile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const [formData, setFormData] = useState({
        // Personal Information
        fullName: '',
        dateOfBirth: '',
        gender: '',
        phoneNumber: '',
        alternateEmail: '',
        address: '',
        city: '',
        state: '',
        pincode: '',

        // Academic Information
        enrollmentNumber: '',
        branch: '',
        currentSemester: '',
        currentYear: '',
        currentCGPA: '',

        // 10th Details
        tenth_board: '',
        tenth_percentage: '',
        tenth_yearOfPassing: '',

        // 12th Details
        twelfth_board: '',
        twelfth_percentage: '',
        twelfth_yearOfPassing: '',

        // Backlogs
        activeBacklogs: 0,
        clearedBacklogs: 0,

        // Education Gap
        hasGap: false,
        gapYears: '',
        gapReason: '',

        // Skills & Interests
        technicalSkills: [],
        softSkills: [],
        languages: [],
        interests: [],

        // Projects
        projects: [],

        // Certifications
        certifications: [],

        // Resume
        resume: null,

        // Social Links
        linkedinUrl: '',
        githubUrl: '',
        portfolioUrl: ''
    });

    const [resumePreview, setResumePreview] = useState(null);
    const [tempSkill, setTempSkill] = useState('');
    const [tempSoftSkill, setTempSoftSkill] = useState('');
    const [tempLanguage, setTempLanguage] = useState('');
    const [tempInterest, setTempInterest] = useState('');

    const branches = [
        'Computer Science',
        'Information Technology',
        'Electronics & Communication',
        'Electrical Engineering',
        'Mechanical Engineering',
        'Civil Engineering',
        'Other'
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleResumeUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                return;
            }
            if (!file.type.includes('pdf') && !file.type.includes('doc')) {
                alert('Please upload a PDF or DOC file');
                return;
            }
            setFormData(prev => ({ ...prev, resume: file }));
            setResumePreview(file.name);
        }
    };

    const addToArray = (arrayName, value, setTemp) => {
        if (value.trim()) {
            setFormData(prev => ({
                ...prev,
                [arrayName]: [...prev[arrayName], value.trim()]
            }));
            setTemp('');
        }
    };

    const removeFromArray = (arrayName, index) => {
        setFormData(prev => ({
            ...prev,
            [arrayName]: prev[arrayName].filter((_, i) => i !== index)
        }));
    };

    const addProject = () => {
        const newProject = {
            id: Date.now(),
            title: '',
            description: '',
            technologies: '',
            link: '',
            duration: ''
        };
        setFormData(prev => ({
            ...prev,
            projects: [...prev.projects, newProject]
        }));
    };

    const updateProject = (id, field, value) => {
        setFormData(prev => ({
            ...prev,
            projects: prev.projects.map(project =>
                project.id === id ? { ...project, [field]: value } : project
            )
        }));
    };

    const removeProject = (id) => {
        setFormData(prev => ({
            ...prev,
            projects: prev.projects.filter(project => project.id !== id)
        }));
    };

    const addCertification = () => {
        const newCert = {
            id: Date.now(),
            name: '',
            issuingOrganization: '',
            issueDate: '',
            credentialUrl: ''
        };
        setFormData(prev => ({
            ...prev,
            certifications: [...prev.certifications, newCert]
        }));
    };

    const updateCertification = (id, field, value) => {
        setFormData(prev => ({
            ...prev,
            certifications: prev.certifications.map(cert =>
                cert.id === id ? { ...cert, [field]: value } : cert
            )
        }));
    };

    const removeCertification = (id) => {
        setFormData(prev => ({
            ...prev,
            certifications: prev.certifications.filter(cert => cert.id !== id)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);

        try {
            // TODO: API call to save student profile
            console.log('Form Data:', formData);
            await new Promise(resolve => setTimeout(resolve, 1000));

            alert('Profile saved successfully!');
            setIsEditing(false);
            navigate('/student/dashboard');
        } catch (error) {
            console.error('Error saving profile:', error);
            alert('Failed to save profile. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Student Profile</h1>
                            <p className="text-sm text-gray-600 mt-1">Complete your profile to apply for placement drives</p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => navigate('/student/dashboard')}
                                className="btn-secondary"
                            >
                                Back to Dashboard
                            </button>
                            <button
                                onClick={handleLogout}
                                className="btn-secondary"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* 1. Personal Information */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">1. Personal Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="Enter your full name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Date of Birth *
                                </label>
                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    value={formData.dateOfBirth}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Gender *
                                </label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                >
                                    <option value="">Select Gender</option>
                                    <option value="MALE">Male</option>
                                    <option value="FEMALE">Female</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Phone Number *
                                </label>
                                <input
                                    type="tel"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="+91 1234567890"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Alternate Email
                                </label>
                                <input
                                    type="email"
                                    name="alternateEmail"
                                    value={formData.alternateEmail}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="alternate@email.com"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Address *
                                </label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="Street address"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    City *
                                </label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="City"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    State *
                                </label>
                                <input
                                    type="text"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="State"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Pincode *
                                </label>
                                <input
                                    type="text"
                                    name="pincode"
                                    value={formData.pincode}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="123456"
                                    pattern="[0-9]{6}"
                                />
                            </div>
                        </div>
                    </div>

                    {/* 2. Academic Information */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">2. Academic Information</h2>

                        {/* Current Education */}
                        <h3 className="text-md font-semibold text-gray-800 mb-3">Current Education</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Enrollment Number *
                                </label>
                                <input
                                    type="text"
                                    name="enrollmentNumber"
                                    value={formData.enrollmentNumber}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="EN12345678"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Branch *
                                </label>
                                <select
                                    name="branch"
                                    value={formData.branch}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                >
                                    <option value="">Select Branch</option>
                                    {branches.map(branch => (
                                        <option key={branch} value={branch}>{branch}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Current Year *
                                </label>
                                <select
                                    name="currentYear"
                                    value={formData.currentYear}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                >
                                    <option value="">Select Year</option>
                                    <option value="1">1st Year</option>
                                    <option value="2">2nd Year</option>
                                    <option value="3">3rd Year</option>
                                    <option value="4">4th Year</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Current Semester *
                                </label>
                                <select
                                    name="currentSemester"
                                    value={formData.currentSemester}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                >
                                    <option value="">Select Semester</option>
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                                        <option key={sem} value={sem}>{sem}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Current CGPA *
                                </label>
                                <input
                                    type="number"
                                    name="currentCGPA"
                                    value={formData.currentCGPA}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="8.5"
                                    min="0"
                                    max="10"
                                    step="0.01"
                                />
                            </div>
                        </div>

                        {/* 10th Details */}
                        <h3 className="text-md font-semibold text-gray-800 mb-3">10th Standard Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Board *
                                </label>
                                <input
                                    type="text"
                                    name="tenth_board"
                                    value={formData.tenth_board}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="CBSE, ICSE, State Board"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Percentage *
                                </label>
                                <input
                                    type="number"
                                    name="tenth_percentage"
                                    value={formData.tenth_percentage}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="85.5"
                                    min="0"
                                    max="100"
                                    step="0.01"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Year of Passing *
                                </label>
                                <input
                                    type="number"
                                    name="tenth_yearOfPassing"
                                    value={formData.tenth_yearOfPassing}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="2020"
                                    min="2000"
                                    max={new Date().getFullYear()}
                                />
                            </div>
                        </div>

                        {/* 12th Details */}
                        <h3 className="text-md font-semibold text-gray-800 mb-3">12th Standard Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Board *
                                </label>
                                <input
                                    type="text"
                                    name="twelfth_board"
                                    value={formData.twelfth_board}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="CBSE, ICSE, State Board"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Percentage *
                                </label>
                                <input
                                    type="number"
                                    name="twelfth_percentage"
                                    value={formData.twelfth_percentage}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="85.5"
                                    min="0"
                                    max="100"
                                    step="0.01"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Year of Passing *
                                </label>
                                <input
                                    type="number"
                                    name="twelfth_yearOfPassing"
                                    value={formData.twelfth_yearOfPassing}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="2022"
                                    min="2000"
                                    max={new Date().getFullYear()}
                                />
                            </div>
                        </div>

                        {/* Backlogs & Gap */}
                        <h3 className="text-md font-semibold text-gray-800 mb-3">Additional Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Active Backlogs
                                </label>
                                <input
                                    type="number"
                                    name="activeBacklogs"
                                    value={formData.activeBacklogs}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="0"
                                    min="0"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Cleared Backlogs
                                </label>
                                <input
                                    type="number"
                                    name="clearedBacklogs"
                                    value={formData.clearedBacklogs}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="0"
                                    min="0"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <div className="flex items-center mb-3">
                                    <input
                                        type="checkbox"
                                        name="hasGap"
                                        checked={formData.hasGap}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="mr-2"
                                    />
                                    <label className="text-sm font-medium text-gray-700">
                                        I have a gap in my education
                                    </label>
                                </div>
                                {formData.hasGap && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Gap Duration (years)
                                            </label>
                                            <input
                                                type="number"
                                                name="gapYears"
                                                value={formData.gapYears}
                                                onChange={handleChange}
                                                disabled={!isEditing}
                                                className="input-field"
                                                placeholder="1"
                                                min="0"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Reason for Gap
                                            </label>
                                            <input
                                                type="text"
                                                name="gapReason"
                                                value={formData.gapReason}
                                                onChange={handleChange}
                                                disabled={!isEditing}
                                                className="input-field"
                                                placeholder="Health, Preparation, etc."
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* 3. Skills & Interests */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Skills & Interests</h2>

                        {/* Technical Skills */}
                        <div className="mb-6">
                            <h3 className="text-md font-semibold text-gray-800 mb-3">Technical Skills</h3>
                            <div className="flex gap-2 mb-2">
                                <input
                                    type="text"
                                    value={tempSkill}
                                    onChange={(e) => setTempSkill(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToArray('technicalSkills', tempSkill, setTempSkill))}
                                    disabled={!isEditing}
                                    className="input-field flex-1"
                                    placeholder="e.g., Python, React, Machine Learning"
                                />
                                <button
                                    type="button"
                                    onClick={() => addToArray('technicalSkills', tempSkill, setTempSkill)}
                                    disabled={!isEditing}
                                    className="btn-secondary"
                                >
                                    Add
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {formData.technicalSkills.map((skill, index) => (
                                    <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                                        {skill}
                                        {isEditing && (
                                            <button
                                                type="button"
                                                onClick={() => removeFromArray('technicalSkills', index)}
                                                className="text-primary-700 hover:text-primary-900"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Soft Skills */}
                        <div className="mb-6">
                            <h3 className="text-md font-semibold text-gray-800 mb-3">Soft Skills</h3>
                            <div className="flex gap-2 mb-2">
                                <input
                                    type="text"
                                    value={tempSoftSkill}
                                    onChange={(e) => setTempSoftSkill(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToArray('softSkills', tempSoftSkill, setTempSoftSkill))}
                                    disabled={!isEditing}
                                    className="input-field flex-1"
                                    placeholder="e.g., Leadership, Communication, Teamwork"
                                />
                                <button
                                    type="button"
                                    onClick={() => addToArray('softSkills', tempSoftSkill, setTempSoftSkill)}
                                    disabled={!isEditing}
                                    className="btn-secondary"
                                >
                                    Add
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {formData.softSkills.map((skill, index) => (
                                    <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                                        {skill}
                                        {isEditing && (
                                            <button
                                                type="button"
                                                onClick={() => removeFromArray('softSkills', index)}
                                                className="text-green-700 hover:text-green-900"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Languages */}
                        <div className="mb-6">
                            <h3 className="text-md font-semibold text-gray-800 mb-3">Languages Known</h3>
                            <div className="flex gap-2 mb-2">
                                <input
                                    type="text"
                                    value={tempLanguage}
                                    onChange={(e) => setTempLanguage(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToArray('languages', tempLanguage, setTempLanguage))}
                                    disabled={!isEditing}
                                    className="input-field flex-1"
                                    placeholder="e.g., English, Hindi, Marathi"
                                />
                                <button
                                    type="button"
                                    onClick={() => addToArray('languages', tempLanguage, setTempLanguage)}
                                    disabled={!isEditing}
                                    className="btn-secondary"
                                >
                                    Add
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {formData.languages.map((language, index) => (
                                    <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                                        {language}
                                        {isEditing && (
                                            <button
                                                type="button"
                                                onClick={() => removeFromArray('languages', index)}
                                                className="text-purple-700 hover:text-purple-900"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Interests */}
                        <div>
                            <h3 className="text-md font-semibold text-gray-800 mb-3">Interests & Hobbies</h3>
                            <div className="flex gap-2 mb-2">
                                <input
                                    type="text"
                                    value={tempInterest}
                                    onChange={(e) => setTempInterest(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addToArray('interests', tempInterest, setTempInterest))}
                                    disabled={!isEditing}
                                    className="input-field flex-1"
                                    placeholder="e.g., Reading, Sports, Music"
                                />
                                <button
                                    type="button"
                                    onClick={() => addToArray('interests', tempInterest, setTempInterest)}
                                    disabled={!isEditing}
                                    className="btn-secondary"
                                >
                                    Add
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {formData.interests.map((interest, index) => (
                                    <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                                        {interest}
                                        {isEditing && (
                                            <button
                                                type="button"
                                                onClick={() => removeFromArray('interests', index)}
                                                className="text-yellow-700 hover:text-yellow-900"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 4. Projects */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">4. Projects</h2>
                        <p className="text-sm text-gray-600 mb-4">Add your academic and personal projects</p>

                        <div className="space-y-4">
                            {formData.projects.map((project, index) => (
                                <div key={project.id} className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="font-semibold text-gray-800">Project {index + 1}</h4>
                                        {isEditing && (
                                            <button
                                                type="button"
                                                onClick={() => removeProject(project.id)}
                                                className="text-sm text-red-600 hover:text-red-900"
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Project Title
                                            </label>
                                            <input
                                                type="text"
                                                value={project.title}
                                                onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                                                disabled={!isEditing}
                                                className="input-field"
                                                placeholder="Project name"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Duration
                                            </label>
                                            <input
                                                type="text"
                                                value={project.duration}
                                                onChange={(e) => updateProject(project.id, 'duration', e.target.value)}
                                                disabled={!isEditing}
                                                className="input-field"
                                                placeholder="e.g., Jan 2024 - Mar 2024"
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Description
                                            </label>
                                            <textarea
                                                value={project.description}
                                                onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                                                disabled={!isEditing}
                                                rows="2"
                                                className="input-field"
                                                placeholder="Brief description of the project..."
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Technologies Used
                                            </label>
                                            <input
                                                type="text"
                                                value={project.technologies}
                                                onChange={(e) => updateProject(project.id, 'technologies', e.target.value)}
                                                disabled={!isEditing}
                                                className="input-field"
                                                placeholder="e.g., React, Node.js, MongoDB"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Project Link (Optional)
                                            </label>
                                            <input
                                                type="url"
                                                value={project.link}
                                                onChange={(e) => updateProject(project.id, 'link', e.target.value)}
                                                disabled={!isEditing}
                                                className="input-field"
                                                placeholder="https://github.com/..."
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {isEditing && (
                            <button
                                type="button"
                                onClick={addProject}
                                className="mt-4 btn-secondary w-full"
                            >
                                + Add Project
                            </button>
                        )}
                    </div>

                    {/* 5. Certifications */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">5. Certifications</h2>
                        <p className="text-sm text-gray-600 mb-4">Add your professional certifications and courses</p>

                        <div className="space-y-4">
                            {formData.certifications.map((cert, index) => (
                                <div key={cert.id} className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="font-semibold text-gray-800">Certification {index + 1}</h4>
                                        {isEditing && (
                                            <button
                                                type="button"
                                                onClick={() => removeCertification(cert.id)}
                                                className="text-sm text-red-600 hover:text-red-900"
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Certification Name
                                            </label>
                                            <input
                                                type="text"
                                                value={cert.name}
                                                onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                                                disabled={!isEditing}
                                                className="input-field"
                                                placeholder="e.g., AWS Certified Developer"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Issuing Organization
                                            </label>
                                            <input
                                                type="text"
                                                value={cert.issuingOrganization}
                                                onChange={(e) => updateCertification(cert.id, 'issuingOrganization', e.target.value)}
                                                disabled={!isEditing}
                                                className="input-field"
                                                placeholder="e.g., Amazon Web Services"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Issue Date
                                            </label>
                                            <input
                                                type="date"
                                                value={cert.issueDate}
                                                onChange={(e) => updateCertification(cert.id, 'issueDate', e.target.value)}
                                                disabled={!isEditing}
                                                className="input-field"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Credential URL (Optional)
                                            </label>
                                            <input
                                                type="url"
                                                value={cert.credentialUrl}
                                                onChange={(e) => updateCertification(cert.id, 'credentialUrl', e.target.value)}
                                                disabled={!isEditing}
                                                className="input-field"
                                                placeholder="https://..."
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {isEditing && (
                            <button
                                type="button"
                                onClick={addCertification}
                                className="mt-4 btn-secondary w-full"
                            >
                                + Add Certification
                            </button>
                        )}
                    </div>

                    {/* 6. Resume Upload */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">6. Resume Upload</h2>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Upload Resume (PDF or DOC) *
                            </label>
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleResumeUpload}
                                disabled={!isEditing}
                                className="input-field"
                            />
                            {resumePreview && (
                                <p className="text-sm text-green-600 mt-2">✓ {resumePreview}</p>
                            )}
                            <p className="text-xs text-gray-500 mt-1">Max size: 5MB. Formats: PDF, DOC, DOCX</p>
                        </div>
                    </div>

                    {/* 7. Social Links */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">7. Social & Professional Links</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    LinkedIn URL
                                </label>
                                <input
                                    type="url"
                                    name="linkedinUrl"
                                    value={formData.linkedinUrl}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="https://linkedin.com/in/..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    GitHub URL
                                </label>
                                <input
                                    type="url"
                                    name="githubUrl"
                                    value={formData.githubUrl}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="https://github.com/..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Portfolio URL
                                </label>
                                <input
                                    type="url"
                                    name="portfolioUrl"
                                    value={formData.portfolioUrl}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="https://yourportfolio.com"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    {isEditing && (
                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => navigate('/student/dashboard')}
                                className="btn-secondary"
                                disabled={isSaving}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn-primary"
                                disabled={isSaving}
                            >
                                {isSaving ? 'Saving...' : 'Save Profile'}
                            </button>
                        </div>
                    )}
                </form>
            </main>
        </div>
    );
}
