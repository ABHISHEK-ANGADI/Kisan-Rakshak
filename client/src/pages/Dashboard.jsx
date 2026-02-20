import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getFarmerProfile, getMyReports } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import StatusBadge from '../components/StatusBadge'
import { 
  AlertCircle, CheckCircle, Clock, DollarSign, 
  Camera, FileText, MapPin, Calendar, TrendingUp 
} from 'lucide-react'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const [profile, setProfile] = useState(null)
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    totalCompensation: 0
  })
  const [loading, setLoading] = useState(true)
  const [recentReports, setRecentReports] = useState([])

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [profileRes, reportsRes] = await Promise.all([
        getFarmerProfile(),
        getMyReports()
      ])

      if (profileRes.data.success) {
        setProfile(profileRes.data.data)
      }

      if (reportsRes.data.success) {
        setStats(reportsRes.data.data.stats)
        setRecentReports(reportsRes.data.data.reports.slice(0, 4))
      }
    } catch (error) {
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section with Weather */}
      <div className="bg-gradient-to-r from-primary to-primary-dark text-white rounded-2xl p-6 shadow-lg">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold mb-2">
              Welcome back, {profile?.name}! 👋
            </h1>
            <p className="opacity-90 flex items-center gap-2">
              <MapPin size={16} />
              {profile?.village}, {profile?.taluk} Taluk, {profile?.district}
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
            <p className="text-sm opacity-90">🌤️ Davanagere</p>
            <p className="text-xl font-semibold">28°C</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-4">
        <Link
          to="/report"
          className="group bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/20 flex items-center space-x-4"
        >
          <div className="bg-green-100 p-4 rounded-xl group-hover:scale-110 transition-transform">
            <Camera className="text-green-600" size={28} />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">Report Damage</h3>
            <p className="text-gray-600">Submit new crop damage report</p>
            <span className="text-sm text-primary mt-1 inline-block">Take photo & GPS →</span>
          </div>
        </Link>

        <Link
          to="/my-applications"
          className="group bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/20 flex items-center space-x-4"
        >
          <div className="bg-blue-100 p-4 rounded-xl group-hover:scale-110 transition-transform">
            <FileText className="text-blue-600" size={28} />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800">My Applications</h3>
            <p className="text-gray-600">View all your reports</p>
            <span className="text-sm text-primary mt-1 inline-block">Track status →</span>
          </div>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Reports</p>
              <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            </div>
            <div className="bg-blue-100 p-2 rounded-lg">
              <FileText className="text-blue-600" size={20} />
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <div className="bg-yellow-100 p-2 rounded-lg">
              <Clock className="text-yellow-600" size={20} />
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Approved</p>
              <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
            </div>
            <div className="bg-green-100 p-2 rounded-lg">
              <CheckCircle className="text-green-600" size={20} />
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Compensation</p>
              <p className="text-2xl font-bold text-purple-600">₹{stats.totalCompensation.toLocaleString()}</p>
            </div>
            <div className="bg-purple-100 p-2 rounded-lg">
              <DollarSign className="text-purple-600" size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reports */}
      {recentReports.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-gray-800">Recent Reports</h3>
            <Link to="/my-applications" className="text-primary hover:underline text-sm font-medium">
              View All →
            </Link>
          </div>
          
          <div className="space-y-3">
            {recentReports.map((report) => (
              <Link
                key={report._id}
                to={`/application/${report._id}`}
                className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition group"
              >
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-semibold text-gray-800">{report.cropType}</span>
                      <StatusBadge status={report.status} />
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {report.affectedArea} acres
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(report.createdAt).toLocaleDateString()}
                      </span>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-600">Survey #{report.surveyNumber}</span>
                    </div>
                    {report.status === 'Approved' && report.totalCompensation > 0 && (
                      <div className="mt-2 text-green-600 font-medium">
                        ₹{report.totalCompensation.toLocaleString()} approved
                      </div>
                    )}
                  </div>
                  {report.imageUrl && (
                    <img
                      src={report.imageUrl}
                      alt="Crop"
                      className="w-16 h-16 object-cover rounded-lg ml-4"
                    />
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Help Section */}
      <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <AlertCircle className="text-blue-600" size={24} />
          </div>
          <div>
            <h4 className="font-semibold text-blue-800 mb-1">Need Help?</h4>
            <p className="text-blue-700 text-sm mb-2">
              If you need assistance with filing a report or checking application status, contact your nearest Raitha Samparka Kendra.
            </p>
            <p className="text-blue-700 text-sm font-medium">
              📞 Helpline: 1800-425-1234
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard