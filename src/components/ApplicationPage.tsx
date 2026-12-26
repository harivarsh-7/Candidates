import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Send, 
  UserCheck, 
  Camera, 
  Upload, 
  FileCode, 
  Trash2, 
  X,
  FileText,
  Save,
  Clock
} from 'lucide-react';
import { CandidateProfile, ProjectFileAttachment } from '../types/candidate';

interface ApplicationPageProps {
  onBack: () => void;
  onSubmitApplication?: (profile: CandidateProfile) => void;
  onDeleteApplication?: (id: string) => void | Promise<void>;
  initialProfile?: CandidateProfile | null;
  defaultUser?: { name?: string; email?: string } | null;
}

export function ApplicationPage({
  onBack,
  onSubmitApplication,
  onDeleteApplication,
  initialProfile,
  defaultUser,
}: ApplicationPageProps) {
  const [formData, setFormData] = useState({
    fullName: initialProfile?.fullName || defaultUser?.name || '',
    email: initialProfile?.email || defaultUser?.email || '',
    phone: initialProfile?.phone || '',
    role: initialProfile?.role || '',
    experience: initialProfile?.experience || '3-5 years',
    salaryExpectation: initialProfile?.salaryExpectation || '$100,000 - $140,000 / year',
    photoUrl: initialProfile?.photoUrl || '',
    age: initialProfile?.age || '',
    gender: initialProfile?.gender || 'Prefer not to say',
    qualification: initialProfile?.qualification || '',
  });

  const [projectFiles, setProjectFiles] = useState<ProjectFileAttachment[]>(
    initialProfile?.projectFiles || []
  );

  // Sync state if initialProfile changes
  useEffect(() => {
    if (initialProfile) {
      setFormData({
        fullName: initialProfile.fullName || defaultUser?.name || '',
        email: initialProfile.email || defaultUser?.email || '',
        phone: initialProfile.phone || '',
        role: initialProfile.role || '',
        experience: initialProfile.experience || '3-5 years',
        salaryExpectation: initialProfile.salaryExpectation || '$100,000 - $140,000 / year',
        photoUrl: initialProfile.photoUrl || '',
        age: initialProfile.age || '',
        gender: initialProfile.gender || 'Prefer not to say',
        qualification: initialProfile.qualification || '',
      });
      setProjectFiles(initialProfile.projectFiles || []);
    }
  }, [initialProfile, defaultUser]);

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false);
  const [applicationId, setApplicationId] = useState(initialProfile?.id || '');

  const hasExistingApplication = Boolean(initialProfile && initialProfile.id);

  const handleDeleteApplication = async () => {
    if (!initialProfile?.id || !onDeleteApplication) return;
    setIsDeleting(true);
    try {
      await onDeleteApplication(initialProfile.id);
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirmModal(false);
    }
  };

  const experienceLevels = [
    'Entry Level (0-2 years)',
    'Mid-Level (3-5 years)',
    'Senior (5-8 years)',
    'Lead / Staff (8+ years)',
  ];

  const genderOptions = [
    'Prefer not to say',
    'Male',
    'Female',
    'Non-Binary',
    'Other',
  ];

  const salaryPresets = [
    '$60,000 - $90,000 / year',
    '$90,000 - $120,000 / year',
    '$120,000 - $160,000 / year',
    '$160,000 - $220,000 / year',
    '$220,000+ / year',
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle Photo Upload (Convert to Data URL for direct storage and preview)
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Please select an image smaller than 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, photoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setFormData((prev) => ({ ...prev, photoUrl: '' }));
  };

  // Handle Project Files Upload
  const handleProjectFilesUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesList = Array.from(e.target.files) as File[];
      const newFiles: ProjectFileAttachment[] = filesList.map((file) => {
        const sizeInMb = (file.size / (1024 * 1024)).toFixed(2);
        const formattedSize = file.size > 1024 * 1024 ? `${sizeInMb} MB` : `${Math.round(file.size / 1024)} KB`;
        return {
          name: file.name,
          size: formattedSize,
          type: file.type || file.name.split('.').pop()?.toUpperCase() || 'FILE',
        };
      });

      setProjectFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleRemoveProjectFile = (index: number) => {
    setProjectFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newId = initialProfile?.id || `DEV-${Math.floor(100000 + Math.random() * 900000)}`;

    const newProfile: CandidateProfile = {
      id: newId,
      fullName: formData.fullName.trim() || defaultUser?.name || 'Candidate',
      email: formData.email.trim() || defaultUser?.email || '',
      phone: formData.phone.trim(),
      role: formData.role.trim() || 'Software Engineer',
      experience: formData.experience,
      salaryExpectation: formData.salaryExpectation.trim() || '$100,000 - $140,000 / year',
      photoUrl: formData.photoUrl,
      age: formData.age.trim() || 'Not specified',
      gender: formData.gender,
      qualification: formData.qualification.trim() || 'Bachelor of Science / Engineering',
      projectFiles: projectFiles.length > 0 ? projectFiles : undefined,
      appliedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      isOpenToWork: true,
    };

    if (onSubmitApplication) {
      onSubmitApplication(newProfile);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDFB] text-slate-900 flex flex-col selection:bg-orange-500 selection:text-white">
      {/* Top Header */}
      <header className="border-b border-orange-100 bg-white/80 backdrop-blur-md sticky top-0 z-30 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            id="back-home-button"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <div className="text-xl font-extrabold tracking-tight text-slate-900">
            DEV<span className="text-orange-600">spawn</span>
          </div>

          <div className="text-xs font-semibold px-2.5 py-1 bg-red-50 text-red-700 border border-red-200 rounded-full">
            Hiring Portal
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10">
        {isSubmitted ? (
          <div
            id="success-confirmation"
            className="bg-white border border-emerald-200 rounded-2xl p-8 sm:p-12 shadow-sm text-center max-w-xl mx-auto my-8"
          >
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              Application Submitted!
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mb-6">
              Thank you for applying to <span className="font-semibold text-slate-800">DEVspawn</span>. Your candidate profile is updated.
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left mb-6 text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Reference ID:</span>
                <span className="font-mono font-bold text-slate-800">{applicationId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Applicant:</span>
                <span className="font-medium text-slate-800">{formData.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Target Role:</span>
                <span className="font-medium text-slate-800">{formData.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Expected Salary:</span>
                <span className="font-medium text-slate-800">{formData.salaryExpectation}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Qualification:</span>
                <span className="font-medium text-slate-800">{formData.qualification || 'Graduated'}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                id="back-to-home-after-submit"
                type="button"
                onClick={onBack}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors"
              >
                <UserCheck className="w-4 h-4" />
                View Profile on Home Page
              </button>
              <button
                id="submit-another-button"
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    fullName: '',
                    email: '',
                    phone: '',
                    role: '',
                    experience: '3-5 years',
                    salaryExpectation: '$100,000 - $140,000 / year',
                    photoUrl: '',
                    age: '',
                    gender: 'Prefer not to say',
                    qualification: '',
                  });
                  setProjectFiles([]);
                }}
                className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors"
              >
                Submit Another Application
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-orange-100/80 rounded-2xl p-6 sm:p-10 shadow-sm">
            {hasExistingApplication && (
              <div className="mb-6 p-4 bg-amber-50/90 border border-amber-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-amber-100 text-amber-700 rounded-lg shrink-0 mt-0.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="text-xs">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-bold text-amber-900 text-sm">Your Submitted Application</span>
                      <span className="px-2 py-0.5 bg-amber-200/80 text-amber-900 font-mono rounded text-[10px] font-bold">
                        Ref: {initialProfile?.id}
                      </span>
                      {initialProfile?.appliedAt && (
                        <span className="inline-flex items-center gap-1 text-amber-800 text-[11px]">
                          <Clock className="w-3 h-3 text-amber-700" />
                          Submitted on {initialProfile.appliedAt}
                        </span>
                      )}
                    </div>
                    <p className="text-amber-800 text-xs leading-relaxed">
                      You have already applied. Your previously submitted form data is loaded below. You can update your details or delete this application.
                    </p>
                  </div>
                </div>

                <button
                  id="banner-delete-application-button"
                  type="button"
                  onClick={() => setShowDeleteConfirmModal(true)}
                  className="px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-800 text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1.5 shrink-0 border border-red-200 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5 text-red-600" />
                  Delete Application
                </button>
              </div>
            )}

            <div className="mb-8 border-b border-slate-100 pb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-semibold uppercase tracking-wider mb-3">
                {hasExistingApplication ? <FileText className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                {hasExistingApplication ? 'Existing Application • Edit Mode' : 'Candidate Application'}
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {hasExistingApplication ? 'Your Submitted Application Form' : 'Candidate Application Form'}
              </h1>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                {hasExistingApplication
                  ? 'Review, update, and manage your previously submitted candidate application details below.'
                  : 'Please fill in your details below to generate your candidate profile on DEVspawn.'}
              </p>
            </div>

            <form id="application-form" onSubmit={handleSubmit} className="space-y-6">
              {/* 1. Applying Photo Upload Input */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Candidate Profile Photo <span className="text-xs text-slate-400 font-normal">(Shown on LinkedIn candidate profile)</span>
                </label>
                <div className="flex items-center gap-5 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                  {formData.photoUrl ? (
                    <div className="relative">
                      <img
                        src={formData.photoUrl}
                        alt="Profile Preview"
                        className="w-20 h-20 rounded-full object-cover border-2 border-orange-500 shadow-xs"
                      />
                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        className="absolute -top-1 -right-1 p-1 bg-red-600 text-white rounded-full hover:bg-red-700 shadow-xs"
                        title="Remove photo"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-slate-200 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400">
                      <Camera className="w-6 h-6 mb-0.5" />
                      <span className="text-[10px] font-medium">No Photo</span>
                    </div>
                  )}

                  <div className="flex-1 space-y-1.5">
                    <label
                      htmlFor="photo-upload-input"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer transition-colors shadow-2xs"
                    >
                      <Upload className="w-3.5 h-3.5 text-slate-500" />
                      {formData.photoUrl ? 'Change Profile Photo' : 'Upload Applying Photo'}
                    </label>
                    <input
                      id="photo-upload-input"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                    <p className="text-xs text-slate-500">
                      Supported formats: JPG, PNG, WEBP up to 5MB.
                    </p>
                  </div>
                </div>
              </div>

              {/* 2. Personal Details (Full Name & Email) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                  />
                </div>
              </div>

              {/* 3. Phone & Position Applied For */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Phone Number / Location
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="text"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000 / San Francisco, CA"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Position Applied For <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="role"
                    name="role"
                    type="text"
                    required
                    value={formData.role}
                    onChange={handleInputChange}
                    placeholder="e.g. Full Stack Engineer, Cloud Architect, etc."
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                  />
                </div>
              </div>

              {/* 4. Age & Gender Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Age <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="age"
                    name="age"
                    type="number"
                    min="18"
                    max="99"
                    required
                    value={formData.age}
                    onChange={handleInputChange}
                    placeholder="e.g. 26"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                  >
                    {genderOptions.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 5. Qualification & Experience Level */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="qualification" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Qualification / Highest Degree <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="qualification"
                    name="qualification"
                    type="text"
                    required
                    value={formData.qualification}
                    onChange={handleInputChange}
                    placeholder="e.g. B.Tech in Computer Science, M.S. in Software"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Experience Level <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="experience"
                    name="experience"
                    required
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                  >
                    {experienceLevels.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 6. Salary Expectation Range */}
              <div>
                <label htmlFor="salaryExpectation" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Salary Expectation Range <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  <input
                    id="salaryExpectation"
                    name="salaryExpectation"
                    type="text"
                    required
                    value={formData.salaryExpectation}
                    onChange={handleInputChange}
                    placeholder="e.g. $100,000 - $130,000 / year or $80k - $100k"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
                  />
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-slate-400">Quick select:</span>
                    {salaryPresets.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, salaryExpectation: preset }))}
                        className="text-xs px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 7. Projects (Insert Files Input) */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Projects (Insert Files)
                </label>
                <p className="text-xs text-slate-500 mb-2">
                  Attach your project archives, source files, documentation, or design specs (ZIP, PDF, JS/TS, code files).
                </p>

                {/* Upload Box */}
                <div className="border-2 border-dashed border-slate-200 hover:border-orange-400 rounded-xl p-5 text-center transition-colors relative bg-slate-50/50 hover:bg-orange-50/30">
                  <input
                    id="project-files-input"
                    type="file"
                    multiple
                    onChange={handleProjectFilesUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  <div className="flex flex-col items-center justify-center pointer-events-none">
                    <Upload className="w-7 h-7 text-slate-400 mb-2" />
                    <p className="text-sm font-semibold text-slate-800">
                      Click or drag project files to insert
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Add multiple project files (ZIP, PDF, DOCX, Code, PNG, etc.)
                    </p>
                  </div>
                </div>

                {/* Attached Project Files List */}
                {projectFiles.length > 0 && (
                  <div className="mt-3 space-y-2">
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Attached Project Files ({projectFiles.length}):
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {projectFiles.map((file, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-2 p-2.5 bg-slate-100/80 border border-slate-200 rounded-lg text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <FileCode className="w-4 h-4 text-orange-600 shrink-0" />
                            <span className="font-medium text-slate-800 truncate" title={file.name}>
                              {file.name}
                            </span>
                            {file.size && (
                              <span className="text-[10px] text-slate-400 shrink-0">
                                ({file.size})
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveProjectFile(idx)}
                            className="text-slate-400 hover:text-red-600 p-1 transition-colors"
                            title="Remove file"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    id="submit-application-button"
                    type="submit"
                    disabled={isSubmitting || isDeleting}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-sm hover:shadow transition-all disabled:opacity-70 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                        {hasExistingApplication ? 'Saving Changes...' : 'Submitting Application...'}
                      </>
                    ) : (
                      <>
                        {hasExistingApplication ? <Save className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                        {hasExistingApplication ? 'Update Application' : 'Submit Application'}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center justify-center px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors cursor-pointer text-sm"
                  >
                    Cancel
                  </button>
                </div>

                {hasExistingApplication && (
                  <button
                    id="bottom-delete-application-button"
                    type="button"
                    disabled={isSubmitting || isDeleting}
                    onClick={() => setShowDeleteConfirmModal(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-red-50 text-red-600 hover:text-red-700 font-semibold rounded-xl border border-red-200 transition-colors cursor-pointer text-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Application
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="p-3 bg-red-100 text-red-600 rounded-xl shrink-0">
                <Trash2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Delete Your Application?
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Are you sure you want to permanently delete your candidate application for <span className="font-semibold text-slate-900">{formData.fullName || 'Candidate'}</span> (Ref: {initialProfile?.id})?
                </p>
                <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 p-2.5 rounded-lg mt-3">
                  ⚠️ This action will remove your profile and attached files from DEVspawn. This cannot be undone.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setShowDeleteConfirmModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm rounded-xl transition-colors cursor-pointer"
              >
                Keep Application
              </button>
              <button
                id="confirm-delete-application-button"
                type="button"
                disabled={isDeleting}
                onClick={handleDeleteApplication}
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm rounded-xl shadow-xs transition-colors cursor-pointer disabled:opacity-60"
              >
                {isDeleting ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    Yes, Delete Application
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-100 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} DEVspawn Technologies, Inc. All rights reserved.
      </footer>
    </div>
  );
}
