import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getReportById } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import StatusBadge from '../components/StatusBadge'
import { 
  MapPin, Calendar, User, FileText, ArrowLeft, 
  Download, Share2, CheckCircle, XCircle, Clock,
  Droplets, Thermometer, Cloud 
} from 'lucide-react'
import toast from 'react-hot-toast'

const ApplicationDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('details')

  useEffect(() => {
    fetchReportDetails()
  }, [id])

  const fetchReportDetails = async () => {
    try {
      const response = await getReportById(id)
      if (response.data.success) {
        setReport(response.data.data)
      }
    } catch (error) {
      toast.error('Failed to load report details')
      navigate('/my-applications')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    // In a real app, generate PDF
    toast.success('Downloading application...')
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    toast.success('Link copied to clipboard!')
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (!report) {
    return null
  }

  const getTimelineStatus = () => {
    const steps = [
      { name: 'Submitted', date: report.createdAt, completed: true },
      { name: 'Under Review', date: report.status === 'Under Review' ? report.updatedAt : null, completed: report.status === 'Under Review' || report.status === 'Approved' || report.status === 'Rejected' },
      { name: 'Verified', date: report.approvedAt, completed: report.status === 'Approved' || report.status === 'Rejected' },
      { name: 'Completed', date: report.approvedAt, completed: report.status === 'Approved' }
    ]
    return steps
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => navigate('/my-applications')}
          className="flex items-center text-primary hover:underline group"
        >
          <ArrowLeft size={18} className="mr-1 group-hover:-translate-x-1 transition" />
          Back to Applications
        </button>
        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
            title="Download"
          >
            <Download size={18} />
          </button>
          <button
            onClick={handleShare}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
            title="Share"
          >
            <Share2 size={18} />
          </button>
        </div>
      </div>

      {/* Header Card */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white rounded-2xl p-6 shadow-lg">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold mb-2">Application Details</h1>
            <p className="text-white/80 text-sm font-mono">ID: {report._id}</p>
          </div>
          <StatusBadge status={report.status} />
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md p-1 flex">
        {['details', 'timeline', 'documents'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 rounded-lg font-medium capitalize transition ${
              activeTab === tab
                ? 'bg-primary text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Details Tab */}
        {activeTab === 'details' && (
          <div className="p-6">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                {/* Farmer Info */}
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3 flex items-center gap-2">
                    <User size={16} />
                    FARMER INFORMATION
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <p><span className="font-medium">Name:</span> {report.farmerName}</p>
                    <p><span className="font-medium">Mobile:</span> {report.mobile}</p>
                    <p><span className="font-medium">Location:</span> {report.location?.lat?.toFixed(6)}, {report.location?.lng?.toFixed(6)}</p>
                  </div>
                </div>

                {/* Land Details */}
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3 flex items-center gap-2">
                    <MapPin size={16} />
                    LAND DETAILS
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <p><span className="font-medium">Survey Number:</span> {report.surveyNumber}</p>
                    <p><span className="font-medium">Crop Type:</span> {report.cropType}</p>
                    <p><span className="font-medium">Affected Area:</span> {report.affectedArea} acres</p>
                    <p><span className="font-medium">Damage Reason:</span> {report.damageReason}</p>
                    {report.description && (
                      <p><span className="font-medium">Description:</span> {report.description}</p>
                    )}
                  </div>
                </div>

                {/* Weather Verification */}
                {report.weatherVerified !== undefined && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-3 flex items-center gap-2">
                      <Cloud size={16} />
                      WEATHER VERIFICATION
                    </h3>
                    <div className={`p-4 rounded-lg ${
                      report.weatherVerified ? 'bg-green-50' : 'bg-yellow-50'
                    }`}>
                      <div className="flex items-center gap-3 mb-2">
                        {report.weatherVerified ? (
                          <CheckCircle className="text-green-600" size={20} />
                        ) : (
                          <Clock className="text-yellow-600" size={20} />
                        )}
                        <span className={`font-medium ${
                          report.weatherVerified ? 'text-green-700' : 'text-yellow-700'
                        }`}>
                          {report.weatherVerified ? 'Rain Confirmed' : 'Weather Check Pending'}
                        </span>
                      </div>
                      {report.weatherData && (
                        <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                          <div className="flex items-center gap-1">
                            <Thermometer size={14} />
                            <span>{report.weatherData.temperature}°C</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Droplets size={14} />
                            <span>{report.weatherData.humidity}% Humidity</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Image */}
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-3">DAMAGE PHOTO</h3>
                  {report.imageUrl && (
                    <img
                      src={report.imageUrl}
                      alt="Crop damage"
                      className="w-full rounded-lg shadow-md"
                    />
                  )}
                </div>

                {/* Compensation Details */}
                {report.status === 'Approved' && (
                  <div className="bg-green-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-green-800 mb-4">Compensation Approved ✅</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-green-700">
                        <span>Affected Area:</span>
                        <span className="font-medium">{report.affectedArea} acres</span>
                      </div>
                      <div className="flex justify-between text-green-700">
                        <span>Rate per Acre:</span>
                        <span className="font-medium">₹{report.ratePerAcre?.toLocaleString()}</span>
                      </div>
                      <div className="border-t border-green-200 my-2"></div>
                      <div className="flex justify-between text-green-800 text-xl font-bold">
                        <span>Total Compensation:</span>
                        <span>₹{report.totalCompensation?.toLocaleString()}</span>
                      </div>
                      {report.approvedAt && (
                        <p className="text-sm text-green-600 mt-2">
                          Approved on: {new Date(report.approvedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Rejection Reason */}
                {report.status === 'Rejected' && report.adminRemarks && (
                  <div className="bg-red-50 p-6 rounded-lg">
                    <div className="flex items-start gap-3">
                      <XCircle className="text-red-600 flex-shrink-0" size={24} />
                      <div>
                        <h3 className="text-lg font-semibold text-red-800 mb-2">Application Rejected</h3>
                        <p className="text-red-700">{report.adminRemarks}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === 'timeline' && (
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-6">Application Timeline</h3>
            <div className="space-y-4">
              {getTimelineStatus().map((step, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.completed ? 'bg-green-500' : 'bg-gray-300'
                    }`}>
                      {step.completed ? (
                        <CheckCircle className="text-white" size={18} />
                      ) : (
                        <Clock className="text-white" size={18} />
                      )}
                    </div>
                    {index < 3 && (
                      <div className={`absolute top-8 left-4 w-0.5 h-12 ${
                        getTimelineStatus()[index + 1].completed ? 'bg-green-500' : 'bg-gray-300'
                      }`}></div>
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <p className="font-semibold text-gray-800">{step.name}</p>
                    {step.date && (
                      <p className="text-sm text-gray-500">
                        {new Date(step.date).toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === 'documents' && (
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Related Documents</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="text-primary" size={20} />
                  <div>
                    <p className="font-medium">Damage Report - {report._id}</p>
                    <p className="text-sm text-gray-500">Uploaded on {new Date(report.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <button
                  onClick={handleDownload}
                  className="text-primary hover:text-primary-dark"
                >
                  <Download size={18} />
                </button>
              </div>
              {report.status === 'Approved' && (
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="text-green-600" size={20} />
                    <div>
                      <p className="font-medium">Compensation Approval Letter</p>
                      <p className="text-sm text-gray-500">Generated on {new Date(report.approvedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="text-primary hover:text-primary-dark"
                  >
                    <Download size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => navigate('/my-applications')}
          className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
        >
          Close
        </button>
        {report.status === 'Rejected' && (
          <Link
            to="/report"
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
          >
            Submit New Report
          </Link>
        )}
      </div>
    </div>
  )
}

export default ApplicationDetails