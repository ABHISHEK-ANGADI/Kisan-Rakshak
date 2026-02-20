const StatusBadge = ({ status }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'Approved':
        return {
          bg: 'bg-green-100',
          text: 'text-green-800',
          border: 'border-green-200',
          icon: '✅',
          label: 'Approved'
        }
      case 'Rejected':
        return {
          bg: 'bg-red-100',
          text: 'text-red-800',
          border: 'border-red-200',
          icon: '❌',
          label: 'Rejected'
        }
      case 'Under Review':
        return {
          bg: 'bg-yellow-100',
          text: 'text-yellow-800',
          border: 'border-yellow-200',
          icon: '🔄',
          label: 'Under Review'
        }
      case 'Pending':
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-800',
          border: 'border-gray-200',
          icon: '⏳',
          label: 'Pending'
        }
      default:
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-800',
          border: 'border-gray-200',
          icon: '📄',
          label: status || 'Unknown'
        }
    }
  }

  const config = getStatusConfig()

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border ${config.bg} ${config.text} ${config.border}`}>
      <span className="text-base">{config.icon}</span>
      {config.label}
    </span>
    
  )
}

export default StatusBadge

