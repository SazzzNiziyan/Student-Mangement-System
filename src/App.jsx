import { useState } from 'react'
import { useForm } from 'react-hook-form'

const courses = ['React', 'Full Stack', 'Backend', 'UI/UX']

const defaultForm = {
  name: '',
  email: '',
  course: '',
  fee: '',
  status: 'Active',
}

const initialStudents = [
  {
    id: 1,
    name: 'Rohan',
    email: 'rohan@gamil.com',
    course: 'React',
    fee: 5000,
    status: 'Completed',
  },
  {
    id: 2,
    name: 'Priya Nair',
    email: 'priya@kodr.dev',
    course: 'Full Stack',
    fee: 8999,
    status: 'Completed',
  },
]

const App = () => {
  const [students, setStudents] = useState(initialStudents)
  const [editingId, setEditingId] = useState(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: defaultForm,
    mode: 'all',
  })

  const totalFees = students.reduce((sum, student) => sum + Number(student.fee), 0)
  const activeStudents = students.filter((student) => student.status === 'Active').length

  const resetForm = () => {
    reset(defaultForm)
    setEditingId(null)
  }

  const submitStudent = (data) => {
    const studentData = {
      name: data.name.trim(),
      email: data.email.trim(),
      course: data.course,
      fee: Number(data.fee),
      status: data.status,
    }

    if (editingId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editingId ? { ...student, ...studentData } : student
        )
      )
    } else {
      const nextId = students.length ? Math.max(...students.map((student) => student.id)) + 1 : 1
      setStudents([...students, { id: nextId, ...studentData }])
    }

    resetForm()
  }

  const handleEdit = (student) => {
    setEditingId(student.id)
    reset({
      name: student.name,
      email: student.email,
      course: student.course,
      fee: String(student.fee),
      status: student.status,
    })
  }

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id))

    if (editingId === id) {
      resetForm()
    }
  }

  return (
    <div className='flex flex-col items-center gap-10 h-screen bg-blue-50 p-4 text-white '>

      {/* dashboard */}
      <div className='bg-blue-950 px-10 h-60 w-[80%] rounded-2xl p-5'>
        <p className='text-green-700'>KODR COHORT</p>
        <h1 className='text-5xl font-bold mb-10'>Student Manager</h1>
        <div className='flex justify-between w-[80%] '>
          <div className='border-l-4 pl-2 border-green-700'>
            <div className='text-3xl font-bold'>{students.length}</div>
            <div className='text-gray-400'>Students</div>
          </div>
          <div className='border-l-4 pl-2  border-green-700'>
            <div className='text-3xl font-bold'>{activeStudents}</div>
            <div className='text-gray-400'>Active</div>
          </div>
          <div className='border-l-4 pl-2 border-green-700'>
            <div className='text-3xl font-bold'>₹{totalFees.toLocaleString('en-IN')}</div>
            <div className='text-gray-400'>Fees Collected</div>
          </div>
        </div>
      </div>

      {/* form & student */}
      <div className='flex text-black gap-[2vw]'>
        {/* form */}
        <div className='w-[30vw] bg-white rounded-2xl p-8 shadow-sm border border-gray-200'>
          <h1 className='text-2xl font-bold'>{editingId ? 'Edit Student' : 'Add Student'}</h1>
          <p className='text-gray-500 mt-2 mb-5'>Details bharo aur cohort me add karo.</p>

          <form onSubmit={handleSubmit(submitStudent)} className='flex flex-col gap-4'>
            <div>
              <label className='block font-semibold mb-2' htmlFor='name'>Full name</label>
              <input
                className={`w-full rounded-xl border bg-blue-50 px-4 py-3 outline-none focus:border-green-700 ${errors.name ? 'border-red-400' : 'border-gray-300'}`}
                id='name'
                placeholder='Aarav Sharma'
                type='text'
                {...register('name', {
                  required: 'Full name is required',
                  minLength: {
                    value: 3,
                    message: 'Name must be at least 3 characters',
                  },
                  maxLength: {
                    value: 40,
                    message: 'Name cannot be more than 40 characters',
                  },
                  pattern: {
                    value: /^[A-Za-z ]+$/,
                    message: 'Name can only contain letters and spaces',
                  },
                })}
              />
              {errors.name && <p className='mt-1 text-sm font-semibold text-red-500'>{errors.name.message}</p>}
            </div>

            <div>
              <label className='block font-semibold mb-2' htmlFor='email'>Email</label>
              <input
                className={`w-full rounded-xl border bg-blue-50 px-4 py-3 outline-none focus:border-green-700 ${errors.email ? 'border-red-400' : 'border-gray-300'}`}
                id='email'
                placeholder='aarav@kodr.dev'
                type='email'
                {...register('email', {
                  required: 'Email is required',
                  minLength: {
                    value: 8,
                    message: 'Email must be at least 8 characters',
                  },
                  maxLength: {
                    value: 60,
                    message: 'Email cannot be more than 60 characters',
                  },
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Enter a valid email address',
                  },
                })}
              />
              {errors.email && <p className='mt-1 text-sm font-semibold text-red-500'>{errors.email.message}</p>}
            </div>

            <div>
              <label className='block font-semibold mb-2' htmlFor='course'>Course</label>
              <select
                className={`w-full rounded-xl border bg-blue-50 px-4 py-3 outline-none focus:border-green-700 ${errors.course ? 'border-red-400' : 'border-gray-300'}`}
                id='course'
                {...register('course', {
                  required: 'Course is required',
                })}
              >
                <option value=''>Select course</option>
                {courses.map((course) => (
                  <option key={course} value={course}>{course}</option>
                ))}
              </select>
              {errors.course && <p className='mt-1 text-sm font-semibold text-red-500'>{errors.course.message}</p>}
            </div>

            <div>
              <label className='block font-semibold mb-2' htmlFor='fee'>Fee paid (₹)</label>
              <input
                className={`w-full rounded-xl border bg-blue-50 px-4 py-3 outline-none focus:border-green-700 ${errors.fee ? 'border-red-400' : 'border-gray-300'}`}
                id='fee'
                min='0'
                placeholder='4999'
                type='number'
                {...register('fee', {
                  required: 'Fee is required',
                  validate: {
                    isNumber: (value) => !Number.isNaN(Number(value)) || 'Fee must be a number',
                    minAmount: (value) => Number(value) >= 1 || 'Fee must be at least ₹1',
                    maxAmount: (value) => Number(value) <= 100000 || 'Fee cannot be more than ₹1,00,000',
                  },
                })}
              />
              {errors.fee && <p className='mt-1 text-sm font-semibold text-red-500'>{errors.fee.message}</p>}
            </div>

            <div>
              <p className='font-semibold mb-2'>Status</p>
              <div className='flex flex-wrap gap-4'>
                {['Active', 'Completed', 'Dropped'].map((status) => (
                  <label key={status} className='flex items-center gap-2 font-semibold'>
                    <input
                      className='accent-green-700'
                      type='radio'
                      value={status}
                      {...register('status', {
                        required: 'Status is required',
                      })}
                    />
                    {status}
                  </label>
                ))}
              </div>
              {errors.status && <p className='mt-1 text-sm font-semibold text-red-500'>{errors.status.message}</p>}
            </div>

            <button
              className='mt-2 rounded-xl bg-green-950 px-4 py-3 font-bold text-white'
              type='submit'
            >
              {editingId ? 'Update Student' : 'Add Student'}
            </button>

            {editingId && (
              <button
                className='rounded-xl border border-gray-300 px-4 py-3 font-bold text-gray-700'
                onClick={resetForm}
                type='button'
              >
                Cancel
              </button>
            )}
          </form>
        </div >
        {/* All Students */}
        <div className='w-[47vw]'>
          <div className='flex items-center justify-between mb-5'>
            <h1 className='text-2xl font-bold'>All Students</h1>
            <p className='text-gray-500 font-semibold'>{students.length} total</p>
          </div>

          <div className='flex flex-col gap-4'>
            {students.map((student) => (
              <div
                className='flex items-center justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-sm'
                key={student.id}
              >
                <div className='flex items-start gap-4'>
                  <div className='h-16 w-1 rounded-full bg-cyan-500'></div>
                  <div>
                    <div className='flex items-center gap-3'>
                      <h2 className='text-xl font-bold'>{student.name}</h2>
                      <span className='rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-600'>
                        {student.status}
                      </span>
                    </div>
                    <p className='text-gray-700'>{student.email}</p>
                    <p className='font-semibold text-gray-600'>
                      {student.course} · ₹{Number(student.fee).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <div className='flex gap-3'>
                  <button
                    className='rounded-xl border border-gray-200 bg-blue-50 px-4 py-2 font-semibold text-gray-700'
                    onClick={() => handleEdit(student)}
                    type='button'
                  >
                    Edit
                  </button>
                  <button
                    className='rounded-xl border border-red-100 bg-red-50 px-4 py-2 font-semibold text-red-500'
                    onClick={() => handleDelete(student.id)}
                    type='button'
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {students.length === 0 && (
              <div className='rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500'>
                No students added yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
