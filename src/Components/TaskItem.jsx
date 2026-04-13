import React, { useEffect, useState } from 'react'
import { getPriorityBadgeColor, getPriorityColor, MENU_OPTIONS, TI_CLASSES } from '../assets/dummy'
import { CheckCircle, MoreVertical } from 'lucide-react'
import axios from 'axios'

const API_BASE = 'http://localhost:4000/api/tasks'

const TaskItem = ({ task, onRefresh, onLogout, showCompleteCheckbox = true }) => {

  const [showMenu, setShowMenu] = useState(false)
  const[isCompleted, setIsCompleted] = useState(
    [true, 1 'yes'].includes(
      typeof task.completed === 'string' ? task.completed.toLowerCase() : task.completed
    )
  )
  const [showEditModal, setShowEditModal] = useState(false)
  const [subtasks, setSubtasks] = useState(task.subtasks || [])

  useEffect(() => {
    setIsCompleted(
      [true, 1, 'yes'].includes(
        typeof task.completed === 'string' ? task.completed.toLowerCase() : task.completed
      )
    )
  }, [task.completed])

  const getAuthHeaders = () => {
    const token = localStorage.getItem('token')
    if(!token) throw new Error("No auth token found")
      return { Authorization: `Bearer ${token}` }
  }

  const borderColor = isCompleted ? "border-green-500" : getPriorityColor(task.priority).split(" ")[0]

  const handleComplete = async () => {
    const newStatus = isCompleted ? 'No' : 'Yes'
    try {
      await axios.put(`${API_BASE}/${task.id}/gp`, { completed: newStatus },{ headers: getAuthHeaders() })
      setIsCompleted(!isCompleted)
      onRefresh?.()
    } catch (err) {
      console.error(err)
      if(err.response?.status == 401) onLogout?.()
    }
  }

  const progress = subtasks.length ? (subtasks.filter(st => st.completed).length / subtasks.length) * 100 : 0

  return (
    <>
      <div className={`${TI_CLASSES.wrapper} ${borderColor}`}>
        <div className={TI_CLASSES.leftContainer}>
          {showCompleteCheckbox && (
            <button onClick={handleComplete} className={`${TI_CLASSES.completeBtn} ${isCompleted ? 'text-green-500' : 'text-gray-300'}`}>
              <CheckCircle size={18} className={`${TI_CLASSES.checkboxIconBase} ${isCompleted ? 'fill-green-500' : ''}`}></CheckCircle>
            </button>
          )}

          <div className='flex-1 min-w-0'>
            <div className='flex items-baseline gap-2 mb-1 flex-wrap'>
              <h3 className={`${TI_CLASSES.titleBase} ${isCompleted ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                {task.title}
              </h3>
              <span className={`${TI_CLASSES.priorityBadge} ${getPriorityBadgeColor(task.priority)}`}>
                {task.priority}
              </span>
            </div>

            {task.description && <p className={TI_CLASSES.description}>{task.description}</p>}
          </div>
        </div>

        <div className={TI_CLASSES.rightContainer}>
          <div className='relative'>
            <button onClick={() => setShowMenu(!showMenu)} className={TI_CLASSES.menuButton}>
              <MoreVertical className='w-4 h-4 sm:w-5 sm:h-5' size={18}></MoreVertical>
            </button>

            {showMenu && (
              <div className={TI_CLASSES.menuDropdown}>
                {MENU_OPTIONS.map(opt => (
                  <button key={opt.action} onClick={() => handleAction(opt.action)} className=''>
                    {opt.icon}{opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default TaskItem
