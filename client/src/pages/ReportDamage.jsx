import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Camera, MapPin, Loader, AlertCircle, 
  CheckCircle, X, Info, ChevronRight, Upload
} from 'lucide-react'
import { submitReport } from '../services/api'
import toast from 'react-hot-toast'

const ReportDamage = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [location, setLocation] = useState(null)
  const [locationLoading, setLocationLoading] = useState(false)
  const [preview, setPreview] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [formData, setFormData] = useState({
    cropType: '',
    damageReason: '',
    affectedArea: '',
    surveyNumber: '',
    description: ''
  })
  const [errors, setErrors] = useState({})
  const [currentStep, setCurrentStep] = useState(1)

  const cropTypes = ['Paddy', 'Maize', 'Cotton', 'Sugarcane', 'Vegetables', 'Fruits', 'Other']
  const damageReasons = ['Flood', 'Heavy Rain', 'Drought', 'Pest Attack', 'Landslide', 'Hailstorm', 'Other']

  // Get GPS location
  const getLocation = () => {
    setLocationLoading(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
          toast.success('📍 Location captured successfully!')
          setLocationLoading(false)
        },
        (error) => {
          let errorMessage = 'Failed to get location'
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Please allow location access to continue'
              break
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location information unavailable'
              break
            case error.TIMEOUT:
              errorMessage = 'Location request timed out'
              break
          }
          toast.error(errorMessage)
          setLocationLoading(false)
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      )
    } else {
      toast.error('Geolocation not supported by your browser')
      setLocationLoading(false)
    }
  }

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB')
        return
      }
      
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file')
        return
      }

      setSelectedFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  // Remove selected image
  const removeImage = () => {
    setSelectedFile(null)
    setPreview(null)
    const input = document.getElementById('imageInput')
    if (input) input.value = ''
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }))
    }
  }

  const handleNextStep = () => {
    const newErrors = {}
    
    if (!selectedFile) {
      newErrors.image = 'Please capture/upload a photo of the damaged crop'
    }
    if (!location) {
      newErrors.location = 'Please capture your farm location'
    }
    
    setErrors(newErrors)
    
    if (Object.keys(newErrors).length === 0) {
      setCurrentStep(2)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrevStep = () => {
    setCurrentStep(1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const validateStep2 = () => {
    const newErrors = {}
    
    if (!formData.surveyNumber?.trim()) {
      newErrors.surveyNumber = 'Survey number is required'
    }
    if (!formData.cropType) {
      newErrors.cropType = 'Please select crop type'
    }
    if (!formData.damageReason) {
      newErrors.damageReason = 'Please select damage reason'
    }
    if (!formData.affectedArea) {
      newErrors.affectedArea = 'Please enter affected area'
    } else if (parseFloat(formData.affectedArea) <= 0) {
      newErrors.affectedArea = 'Area must be greater than 0'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateStep2()) {
      return
    }

    setLoading(true)

    try {
      const formDataToSend = new FormData()
      formDataToSend.append('image', selectedFile)
      formDataToSend.append('cropType', formData.cropType)
      formDataToSend.append('damageReason', formData.damageReason)
      formDataToSend.append('affectedArea', formData.affectedArea)
      formDataToSend.append('surveyNumber', formData.surveyNumber)
      formDataToSend.append('description', formData.description || '')
      formDataToSend.append('location', JSON.stringify(location))

      const response = await submitReport(formDataToSend)
      
      if (response.data?.success) {
        toast.success('✅ Report submitted successfully!')
        setTimeout(() => {
          navigate('/my-applications')
        }, 2000)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit report')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-primary mb-2">Report Crop Damage</h1>
        <p className="text-gray-600">Fill in the details to report crop damage and claim compensation</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              currentStep >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              1
            </div>
            <div className={`flex-1 h-1 mx-2 ${
              currentStep >= 2 ? 'bg-primary' : 'bg-gray-200'
            }`} />
          </div>
          <div className="flex items-center flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              currentStep >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
            }`}>
              2
            </div>
          </div>
        </div>
        <div className="flex justify-between mt-2 text-sm">
          <span className={currentStep >= 1 ? 'text-primary font-medium' : 'text-gray-500'}>
            Photo & Location
          </span>
          <span className={currentStep >= 2 ? 'text-primary font-medium' : 'text-gray-500'}>
            Crop Details
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
        {/* Step 1: Photo & Location */}
        {currentStep === 1 && (
          <div className="space-y-6">
            {/* Image Capture */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                Step 1: Upload Damage Photo 📸
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-primary transition-colors">
                <input
                  type="file"
                  id="imageInput"
                  accept="image/*"
                  capture="environment"
                  onChange={handleImageChange}
                  className="hidden"
                />
                
                {preview ? (
                  <div className="space-y-4">
                    <div className="relative inline-block">
                      <img 
                        src={preview} 
                        alt="Preview" 
                        className="max-h-64 mx-auto rounded-lg shadow-lg"
                      />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition shadow-lg"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <p className="text-sm text-green-600 flex items-center justify-center gap-1">
                      <CheckCircle size={16} />
                      Image selected successfully
                    </p>
                  </div>
                ) : (
                  <label
                    htmlFor="imageInput"
                    className="cursor-pointer block py-8"
                  >
                    <Camera className="mx-auto h-16 w-16 text-gray-400 mb-3" />
                    <p className="text-lg font-medium text-gray-700 mb-1">
                      Click to take a photo
                    </p>
                    <p className="text-sm text-gray-500">
                      or drag and drop (Max: 5MB)
                    </p>
                  </label>
                )}
              </div>
              {errors.image && (
                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.image}
                </p>
              )}
            </div>

            {/* Location Capture */}
            <div>
              <label className="block text-lg font-semibold text-gray-800 mb-3">
                Step 2: Capture Farm Location 📍
              </label>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <button
                    type="button"
                    onClick={getLocation}
                    disabled={locationLoading}
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-dark transition disabled:opacity-50 min-w-[180px] justify-center"
                  >
                    {locationLoading ? (
                      <>
                        <Loader className="animate-spin" size={18} />
                        <span>Getting location...</span>
                      </>
                    ) : (
                      <>
                        <MapPin size={18} />
                        <span>Get Current Location</span>
                      </>
                    )}
                  </button>
                  
                  {location && (
                    <div className="flex-1 bg-green-50 text-green-700 p-3 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle size={16} />
                        <span className="font-medium">Location Captured</span>
                      </div>
                      <p className="text-xs font-mono">
                        Lat: {location.lat.toFixed(6)}, Lng: {location.lng.toFixed(6)}
                      </p>
                    </div>
                  )}
                </div>
                
                <p className="text-xs text-gray-500 mt-3">
                  <Info size={12} className="inline mr-1" />
                  Location is required for verification purposes
                </p>
              </div>
              {errors.location && (
                <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {errors.location}
                </p>
              )}
            </div>

            {/* Next Button */}
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={handleNextStep}
                className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition flex items-center gap-2"
              >
                Next Step
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Crop Details */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Step 3: Enter Crop Details
            </h3>

            {/* Survey Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Land Survey Number <span className="text-red-500">*</span>
                <span className="text-gray-500 text-xs ml-2">(for Dishaank verification)</span>
              </label>
              <input
                type="text"
                name="surveyNumber"
                value={formData.surveyNumber}
                onChange={handleChange}
                placeholder="e.g., 14/A/123"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition ${
                  errors.surveyNumber ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.surveyNumber && (
                <p className="mt-1 text-sm text-red-600">{errors.surveyNumber}</p>
              )}
            </div>

            {/* Crop Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Crop Type <span className="text-red-500">*</span>
              </label>
              <select
                name="cropType"
                value={formData.cropType}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                  errors.cropType ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select Crop</option>
                {cropTypes.map(crop => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
              {errors.cropType && (
                <p className="mt-1 text-sm text-red-600">{errors.cropType}</p>
              )}
            </div>

            {/* Damage Reason */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Damage Reason <span className="text-red-500">*</span>
              </label>
              <select
                name="damageReason"
                value={formData.damageReason}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                  errors.damageReason ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select Reason</option>
                {damageReasons.map(reason => (
                  <option key={reason} value={reason}>{reason}</option>
                ))}
              </select>
              {errors.damageReason && (
                <p className="mt-1 text-sm text-red-600">{errors.damageReason}</p>
              )}
            </div>

            {/* Affected Area */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Affected Area (in acres) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="affectedArea"
                value={formData.affectedArea}
                onChange={handleChange}
                min="0.1"
                step="0.1"
                placeholder="e.g., 2.5"
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                  errors.affectedArea ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.affectedArea && (
                <p className="mt-1 text-sm text-red-600">{errors.affectedArea}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Description <span className="text-gray-500 text-xs">(Optional)</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                placeholder="Add any additional details about the damage"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Summary */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-medium text-blue-800 mb-2 flex items-center gap-2">
                <Info size={16} />
                Summary
              </h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Location: {location ? 'Captured ✓' : 'Not captured'}</li>
                <li>• Image: {selectedFile ? 'Uploaded ✓' : 'Pending'}</li>
                {formData.cropType && <li>• Crop: {formData.cropType}</li>}
                {formData.affectedArea && <li>• Area: {formData.affectedArea} acres</li>}
              </ul>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={handlePrevStep}
                className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                ← Previous
              </button>
              
              <button
                type="submit"
                disabled={loading}
                className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition disabled:opacity-50 flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader className="animate-spin" size={18} />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Upload size={18} />
                    <span>Submit Report</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>

      {/* Help Section */}
      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="text-yellow-600 flex-shrink-0 mt-1" size={18} />
          <div>
            <h4 className="font-medium text-yellow-800 mb-1">Need help?</h4>
            <p className="text-sm text-yellow-700">
              Make sure to capture clear photos of the damaged crop. The GPS location helps verify your claim faster.
              For assistance, contact your nearest Raitha Samparka Kendra.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReportDamage