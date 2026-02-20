import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getMyReports } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import StatusBadge from '../components/StatusBadge'
import { Calendar, MapPin, FileText, Search, Filter, X } from 'lucide-react'
import toast from 'react-hot-toast'

const MyApplications = () => {
  const [reports, setReports] = useState([])
  const [filteredReports, setFilteredReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    fetchReports()
  }, [])

  useEffect(() => {
    filterReports()
  }, [searchTerm, statusFilter, reports])

  const fetchReports = async () => {
    try {
      const response = await getMyReports()
      if (response.data.success) {
        setReports(response.data.data.reports)
        setFilteredReports(response.data.data.reports)
      }
    } catch (error) {
      toast.error('Failed to load reports')
    } finally {
      setLoading(false)
    }
  }

  const filterReports = () => {
    let filtered = [...reports]

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(r => r.status === statusFilter)
    }

    // Apply search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(r => 
        r.cropType.toLowerCase().includes(term) ||
        r.surveyNumber.toLowerCase().includes(term) ||
        r._id.toLowerCase().includes(term)
      )
    }

    setFilteredReports(filtered)
  }

  const clearFilters = () => {
    setSearchTerm('')
    setStatusFilter('all')
  }

  if (loading) {
    return <LoadingSpinner />
  }

  const getStatusCount = (status) => {
    return reports.filter(r => r.status === status).length
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">My Applications</h1>
        <Link
          to="/report"
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition flex items-center gap-2"
        >
          <FileText size={18} />
          New Report
        </Link>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-3 rounded-lg shadow-sm text-center">
          <p className="text-2xl font-bold text-primary">{reports.length}</p>
          <p className="text-sm text-gray-600">Total</p>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm text-center">
          <p className="text-2xl font-bold text-yellow-600">{getStatusCount('Pending')}</p>
          <p className="text-sm text-gray-600">Pending</p>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm text-center">
          <p className="text-2xl font-bold text-green-600">{getStatusCount('Approved')}</p>
          <p className="text-sm text-gray-600">Approved</p>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm text-center">
          <p className="text-2xl font-bold text-red-600">{getStatusCount('Rejected')}</p>
          <p className="text-sm text-gray-600">Rejected</p>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by crop, survey number, or application ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Filter size={18} />
            Filter
            {statusFilter !== 'all' && (
              <span className="bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                1
              </span>
            )}
          </button>

          {/* Clear Filters */}
          {(searchTerm || statusFilter !== 'all') && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
            >
              <X size={18} />
              Clear
            </button>
          )}
        </div>

        {/* Filter Options */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Status
            </label>
            <div className="flex flex-wrap gap-2">
              {['all', 'Pending', 'Under Review', 'Approved', 'Rejected'].map(status => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    statusFilter === status
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status === 'all' ? 'All' : status}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <p className="text-sm text-gray-600">
        Showing {filteredReports.length} of {reports.length} applications
      </p>

      {/* Reports List */}
      {filteredReports.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <FileText className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No Reports Found</h3>
          <p className="text-gray-500 mb-4">
            {reports.length === 0 
              ? "You haven't submitted any crop damage reports yet."
              : "No reports match your search criteria."}
          </p>
          {reports.length === 0 ? (
            <Link
              to="/report"
              className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition"
            >
              Report Damage Now
            </Link>
          ) : (
            <button
              onClick={clearFilters}
              className="inline-block bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReports.map((report) => (
            <Link
              key={report._id}
              to={`/application/${report._id}`}
              className="block bg-white rounded-lg shadow-md hover:shadow-lg transition p-6"
            >
              <div className="flex flex-wrap gap-4">
                {/* Image */}
                {report.imageUrl && (
                  <img
                    src={report.imageUrl}
                    alt="Crop damage"
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                )}

                {/* Details */}
                <div className="flex-1">
                  <div className="flex flex-wrap justify-between items-start gap-3">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-800">
                          {report.cropType} - {report.affectedArea} acres
                        </h3>
                        <StatusBadge status={report.status} />
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 text-sm">
                        <div className="flex items-center gap-1 text-gray-600">
                          <MapPin size={14} />
                          <span>Survey #{report.surveyNumber}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-600">
                          <Calendar size={14} />
                          <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div className="text-gray-600">
                          <span className="font-medium">Damage:</span> {report.damageReason}
                        </div>
                      </div>

                      {report.status === 'Approved' && report.totalCompensation > 0 && (
                        <div className="mt-3 bg-green-50 text-green-700 px-4 py-2 rounded-lg inline-block">
                          <span className="font-semibold">Compensation: ₹{report.totalCompensation.toLocaleString()}</span>
                        </div>
                      )}

                      {report.status === 'Rejected' && report.adminRemarks && (
                        <div className="mt-3 text-sm text-red-600">
                          <span className="font-medium">Reason: </span>
                          {report.adminRemarks}
                        </div>
                      )}
                    </div>

                    <span className="text-primary text-sm font-medium">
                      View Details →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyApplications