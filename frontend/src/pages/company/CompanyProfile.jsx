import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function CompanyProfile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const [formData, setFormData] = useState({
        // Core Company Identification
        companyName: '',
        companyLogo: null,
        website: '',
        industry: '',
        description: '',
        employeeCount: '',
        foundedYear: '',

        // Contact Information
        address: '',
        city: '',
        state: '',
        pincode: '',
        contactPersonName: '',
        contactPersonDesignation: '',
        contactEmail: '',
        contactPhone: '',
        linkedinUrl: '',
        twitterUrl: '',

        // Placement-Specific Data
        pocName: '',
        pocEmail: '',
        pocPhone: '',
        jobRoles: [],
        hasBond: false,
        bondDuration: '',
        bondAmount: '',
        workLocations: [],

        // Eligibility Criteria
        minCGPA: '',
        allowedBranches: [],
        activeBacklogsAllowed: 0,
        maxEducationGap: '',
        min10thPercentage: '',
        min12thPercentage: '',

        // Recruitment Workflow
        recruitmentProcess: []
    });

    const [logoPreview, setLogoPreview] = useState(null);
    const [tempJobRole, setTempJobRole] = useState('');
    const [tempLocation, setTempLocation] = useState('');

    const branches = [
        { code: 'CS', name: 'Computer Science' },
        { code: 'IT', name: 'Information Technology' },
        { code: 'EC', name: 'Electronics & Communication' },
        { code: 'EE', name: 'Electrical Engineering' },
        { code: 'ME', name: 'Mechanical Engineering' },
        { code: 'CE', name: 'Civil Engineering' },
        { code: 'OTHER', name: 'Other' }
    ];

    const processStepTypes = [
        { value: 'PPT', label: 'Pre-Placement Talk (PPT)' },
        { value: 'TEST', label: 'Online Test (Aptitude/Technical)' },
        { value: 'GD', label: 'Group Discussion' },
        { value: 'TECHNICAL_INTERVIEW', label: 'Technical Interview' },
        { value: 'HR_INTERVIEW', label: 'HR Interview' },
        { value: 'OTHER', label: 'Other' }
    ];

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleLogoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                alert('File size must be less than 2MB');
                return;
            }
            if (!file.type.startsWith('image/')) {
                alert('Please upload an image file');
                return;
            }
            setFormData(prev => ({ ...prev, companyLogo: file }));

            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleBranchToggle = (branchCode) => {
        setFormData(prev => ({
            ...prev,
            allowedBranches: prev.allowedBranches.includes(branchCode)
                ? prev.allowedBranches.filter(b => b !== branchCode)
                : [...prev.allowedBranches, branchCode]
        }));
    };

    const addJobRole = () => {
        if (tempJobRole.trim()) {
            setFormData(prev => ({
                ...prev,
                jobRoles: [...prev.jobRoles, tempJobRole.trim()]
            }));
            setTempJobRole('');
        }
    };

    const removeJobRole = (index) => {
        setFormData(prev => ({
            ...prev,
            jobRoles: prev.jobRoles.filter((_, i) => i !== index)
        }));
    };

    const addLocation = () => {
        if (tempLocation.trim()) {
            setFormData(prev => ({
                ...prev,
                workLocations: [...prev.workLocations, tempLocation.trim()]
            }));
            setTempLocation('');
        }
    };

    const removeLocation = (index) => {
        setFormData(prev => ({
            ...prev,
            workLocations: prev.workLocations.filter((_, i) => i !== index)
        }));
    };

    const addProcessStep = () => {
        const newStep = {
            id: Date.now(),
            stepType: 'PPT',
            stepName: '',
            description: '',
            dateTime: '',
            order: formData.recruitmentProcess.length
        };
        setFormData(prev => ({
            ...prev,
            recruitmentProcess: [...prev.recruitmentProcess, newStep]
        }));
    };

    const updateProcessStep = (id, field, value) => {
        setFormData(prev => ({
            ...prev,
            recruitmentProcess: prev.recruitmentProcess.map(step =>
                step.id === id ? { ...step, [field]: value } : step
            )
        }));
    };

    const removeProcessStep = (id) => {
        setFormData(prev => ({
            ...prev,
            recruitmentProcess: prev.recruitmentProcess.filter(step => step.id !== id)
        }));
    };

    const moveProcessStep = (index, direction) => {
        const newProcess = [...formData.recruitmentProcess];
        const newIndex = direction === 'up' ? index - 1 : index + 1;

        if (newIndex >= 0 && newIndex < newProcess.length) {
            [newProcess[index], newProcess[newIndex]] = [newProcess[newIndex], newProcess[index]];
            newProcess.forEach((step, idx) => step.order = idx);
            setFormData(prev => ({ ...prev, recruitmentProcess: newProcess }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (formData.allowedBranches.length === 0) {
            alert('Please select at least one allowed branch');
            return;
        }

        setIsSaving(true);

        try {
            // TODO: API call to save company profile
            console.log('Form Data:', formData);
            await new Promise(resolve => setTimeout(resolve, 1000));

            alert('Company profile saved successfully! Pending admin verification.');
            setIsEditing(false);
            navigate('/company/dashboard');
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
                            <h1 className="text-2xl font-bold text-gray-900">Company Profile</h1>
                            <p className="text-sm text-gray-600 mt-1">Complete your profile to start posting placement drives</p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => navigate('/company/dashboard')}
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
                    {/* 1. Core Company Identification */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">1. Core Company Identification</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Company Logo */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Company Logo
                                </label>
                                <div className="flex items-center gap-4">
                                    {logoPreview && (
                                        <div className="w-24 h-24 border-2 border-gray-300 rounded-lg overflow-hidden">
                                            <img src={logoPreview} alt="Logo preview" className="w-full h-full object-contain" />
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleLogoUpload}
                                        disabled={!isEditing}
                                        className="input-field"
                                    />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Max size: 2MB. Formats: JPG, PNG, SVG</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Company Name *
                                </label>
                                <input
                                    type="text"
                                    name="companyName"
                                    value={formData.companyName}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="Enter company name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Corporate Website *
                                </label>
                                <input
                                    type="url"
                                    name="website"
                                    value={formData.website}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="https://example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Industry Sector *
                                </label>
                                <select
                                    name="industry"
                                    value={formData.industry}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                >
                                    <option value="">Select Industry</option>
                                    <option value="IT">Information Technology</option>
                                    <option value="CORE_ENGINEERING">Core Engineering</option>
                                    <option value="FINANCE">Finance & Banking</option>
                                    <option value="EDTECH">EdTech</option>
                                    <option value="HEALTHCARE">Healthcare</option>
                                    <option value="MANUFACTURING">Manufacturing</option>
                                    <option value="RETAIL">Retail & E-commerce</option>
                                    <option value="CONSULTING">Consulting</option>
                                    <option value="TELECOM">Telecommunications</option>
                                    <option value="OTHER">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Employee Count
                                </label>
                                <select
                                    name="employeeCount"
                                    value={formData.employeeCount}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                >
                                    <option value="">Select Range</option>
                                    <option value="1-10">1-10</option>
                                    <option value="11-50">11-50</option>
                                    <option value="51-200">51-200</option>
                                    <option value="201-500">201-500</option>
                                    <option value="501-1000">501-1000</option>
                                    <option value="1000+">1000+</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Founded Year
                                </label>
                                <input
                                    type="number"
                                    name="foundedYear"
                                    value={formData.foundedYear}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="2020"
                                    min="1800"
                                    max={new Date().getFullYear()}
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Company Description/About *
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    rows="4"
                                    className="input-field"
                                    placeholder="Brief overview of your company's mission and values..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* 2. Contact Information */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">2. Contact Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Contact Person Name *
                                </label>
                                <input
                                    type="text"
                                    name="contactPersonName"
                                    value={formData.contactPersonName}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="Full name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Designation *
                                </label>
                                <input
                                    type="text"
                                    name="contactPersonDesignation"
                                    value={formData.contactPersonDesignation}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="Manager"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Contact Email *
                                </label>
                                <input
                                    type="email"
                                    name="contactEmail"
                                    value={formData.contactEmail}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="contact@company.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Contact Phone *
                                </label>
                                <input
                                    type="tel"
                                    name="contactPhone"
                                    value={formData.contactPhone}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="+91 1234567890"
                                />
                            </div>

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
                                    placeholder="https://linkedin.com/company/..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Twitter URL
                                </label>
                                <input
                                    type="url"
                                    name="twitterUrl"
                                    value={formData.twitterUrl}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="https://twitter.com/..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* 3. Placement-Specific Data */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Placement-Specific Data (Hiring Profile)</h2>

                        {/* Point of Contact */}
                        <div className="mb-6">
                            <h3 className="text-md font-semibold text-gray-800 mb-3">Point of Contact (HR Representative)</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        POC Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="pocName"
                                        value={formData.pocName}
                                        onChange={handleChange}
                                        required
                                        disabled={!isEditing}
                                        className="input-field"
                                        placeholder="HR Manager name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        POC Email *
                                    </label>
                                    <input
                                        type="email"
                                        name="pocEmail"
                                        value={formData.pocEmail}
                                        onChange={handleChange}
                                        required
                                        disabled={!isEditing}
                                        className="input-field"
                                        placeholder="hr@company.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        POC Phone *
                                    </label>
                                    <input
                                        type="tel"
                                        name="pocPhone"
                                        value={formData.pocPhone}
                                        onChange={handleChange}
                                        required
                                        disabled={!isEditing}
                                        className="input-field"
                                        placeholder="+91 1234567890"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Job Roles */}
                        <div className="mb-6">
                            <h3 className="text-md font-semibold text-gray-800 mb-3">Job Roles Offered</h3>
                            <div className="flex gap-2 mb-2">
                                <input
                                    type="text"
                                    value={tempJobRole}
                                    onChange={(e) => setTempJobRole(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addJobRole())}
                                    disabled={!isEditing}
                                    className="input-field flex-1"
                                    placeholder="e.g., Software Developer"
                                />
                                <button
                                    type="button"
                                    onClick={addJobRole}
                                    disabled={!isEditing}
                                    className="btn-secondary"
                                >
                                    Add
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {formData.jobRoles.map((role, index) => (
                                    <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                                        {role}
                                        {isEditing && (
                                            <button
                                                type="button"
                                                onClick={() => removeJobRole(index)}
                                                className="text-primary-700 hover:text-primary-900"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Service Bond */}
                        <div className="mb-6">
                            <h3 className="text-md font-semibold text-gray-800 mb-3">Service Bond Details</h3>
                            <div className="flex items-center mb-3">
                                <input
                                    type="checkbox"
                                    name="hasBond"
                                    checked={formData.hasBond}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="mr-2"
                                />
                                <label className="text-sm font-medium text-gray-700">
                                    This position has a service bond
                                </label>
                            </div>
                            {formData.hasBond && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Bond Duration (years)
                                        </label>
                                        <input
                                            type="number"
                                            name="bondDuration"
                                            value={formData.bondDuration}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            className="input-field"
                                            placeholder="2"
                                            min="0"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Bond Amount (₹)
                                        </label>
                                        <input
                                            type="number"
                                            name="bondAmount"
                                            value={formData.bondAmount}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            className="input-field"
                                            placeholder="200000"
                                            min="0"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Work Locations */}
                        <div>
                            <h3 className="text-md font-semibold text-gray-800 mb-3">Work Locations</h3>
                            <div className="flex gap-2 mb-2">
                                <input
                                    type="text"
                                    value={tempLocation}
                                    onChange={(e) => setTempLocation(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLocation())}
                                    disabled={!isEditing}
                                    className="input-field flex-1"
                                    placeholder="e.g., Bangalore, Remote"
                                />
                                <button
                                    type="button"
                                    onClick={addLocation}
                                    disabled={!isEditing}
                                    className="btn-secondary"
                                >
                                    Add
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {formData.workLocations.map((location, index) => (
                                    <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                                        {location}
                                        {isEditing && (
                                            <button
                                                type="button"
                                                onClick={() => removeLocation(index)}
                                                className="text-blue-700 hover:text-blue-900"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 4. Eligibility Criteria */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">4. Eligibility Criteria (Shortlisting Parameters)</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Minimum CGPA *
                                </label>
                                <input
                                    type="number"
                                    name="minCGPA"
                                    value={formData.minCGPA}
                                    onChange={handleChange}
                                    required
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="7.5"
                                    min="0"
                                    max="10"
                                    step="0.01"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Active Backlogs Allowed
                                </label>
                                <input
                                    type="number"
                                    name="activeBacklogsAllowed"
                                    value={formData.activeBacklogsAllowed}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="0"
                                    min="0"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Maximum Education Gap (years)
                                </label>
                                <input
                                    type="number"
                                    name="maxEducationGap"
                                    value={formData.maxEducationGap}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="1"
                                    min="0"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Minimum 10th Percentage
                                </label>
                                <input
                                    type="number"
                                    name="min10thPercentage"
                                    value={formData.min10thPercentage}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="60"
                                    min="0"
                                    max="100"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Minimum 12th Percentage
                                </label>
                                <input
                                    type="number"
                                    name="min12thPercentage"
                                    value={formData.min12thPercentage}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input-field"
                                    placeholder="60"
                                    min="0"
                                    max="100"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Allowed Branches *
                                </label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {branches.map(branch => (
                                        <label key={branch.code} className="flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={formData.allowedBranches.includes(branch.code)}
                                                onChange={() => handleBranchToggle(branch.code)}
                                                disabled={!isEditing}
                                                className="mr-2"
                                            />
                                            <span className="text-sm text-gray-700">{branch.name}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 5. Recruitment Workflow */}
                    <div className="card">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">5. Recruitment Workflow (Selection Process)</h2>
                        <p className="text-sm text-gray-600 mb-4">Define the steps in your recruitment process. Students will see this to understand what to expect.</p>

                        <div className="space-y-4">
                            {formData.recruitmentProcess.map((step, index) => (
                                <div key={step.id} className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="font-semibold text-gray-800">Step {index + 1}</h4>
                                        <div className="flex gap-2">
                                            {index > 0 && (
                                                <button
                                                    type="button"
                                                    onClick={() => moveProcessStep(index, 'up')}
                                                    disabled={!isEditing}
                                                    className="text-sm text-gray-600 hover:text-gray-900"
                                                >
                                                    ↑
                                                </button>
                                            )}
                                            {index < formData.recruitmentProcess.length - 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => moveProcessStep(index, 'down')}
                                                    disabled={!isEditing}
                                                    className="text-sm text-gray-600 hover:text-gray-900"
                                                >
                                                    ↓
                                                </button>
                                            )}
                                            {isEditing && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeProcessStep(step.id)}
                                                    className="text-sm text-red-600 hover:text-red-900"
                                                >
                                                    Remove
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Step Type
                                            </label>
                                            <select
                                                value={step.stepType}
                                                onChange={(e) => updateProcessStep(step.id, 'stepType', e.target.value)}
                                                disabled={!isEditing}
                                                className="input-field"
                                            >
                                                {processStepTypes.map(type => (
                                                    <option key={type.value} value={type.value}>{type.label}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Step Name
                                            </label>
                                            <input
                                                type="text"
                                                value={step.stepName}
                                                onChange={(e) => updateProcessStep(step.id, 'stepName', e.target.value)}
                                                disabled={!isEditing}
                                                className="input-field"
                                                placeholder="e.g., Coding Round"
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Description (Optional)
                                            </label>
                                            <textarea
                                                value={step.description}
                                                onChange={(e) => updateProcessStep(step.id, 'description', e.target.value)}
                                                disabled={!isEditing}
                                                rows="2"
                                                className="input-field"
                                                placeholder="Brief description of this step..."
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Date & Time (Optional)
                                            </label>
                                            <input
                                                type="datetime-local"
                                                value={step.dateTime}
                                                onChange={(e) => updateProcessStep(step.id, 'dateTime', e.target.value)}
                                                disabled={!isEditing}
                                                className="input-field"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {isEditing && (
                            <button
                                type="button"
                                onClick={addProcessStep}
                                className="mt-4 btn-secondary w-full"
                            >
                                + Add Process Step
                            </button>
                        )}
                    </div>

                    {/* Submit Button */}
                    {isEditing && (
                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => navigate('/company/dashboard')}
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
                                {isSaving ? 'Saving...' : 'Save & Submit for Verification'}
                            </button>
                        </div>
                    )}
                </form>
            </main>
        </div>
    );
}
