// src/pages/PatientsPage.tsx
import { useState, useMemo } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { useToast } from '@/hooks/useToast'
import { AVATAR_COLORS } from '@/data/mockData'
import Avatar from '@/components/Avatar'
import StatusChip from '@/components/StatusChip'
import Modal from '@/components/Modal'
import type { Patient } from '@/types'
import { Icons } from '@/components/Icons'
import { cn } from '@/utils/helpers'

// ── Add Patient Modal ──────────────────────────────────────
interface NewPatientForm {
  name: string; age: string; gender: string; blood: string
  doctor: string; department: string; diagnosis: string
  phone: string; email: string; address: string; insurance: string
}

const EMPTY_FORM: NewPatientForm = {
  name: '', age: '', gender: 'Female', blood: 'O+',
  doctor: '', department: '', diagnosis: '',
  phone: '', email: '', address: '', insurance: '',
}

function AddPatientModal({ onClose }: { onClose: () => void }) {
  const addPatient = useAppStore((s) => s.addPatient)
  const toast = useToast()
  const [form, setForm] = useState<NewPatientForm>(EMPTY_FORM)

  const set = (k: keyof NewPatientForm, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const handleSubmit = () => {
    if (!form.name.trim() || !form.age || !form.doctor.trim()) {
      toast('error', 'Missing fields', 'Name, Age, and Doctor are required')
      return
    }
    const patient: Omit<Patient, 'id' | 'color'> = {
      name: form.name, age: parseInt(form.age), gender: form.gender,
      blood: form.blood, doctor: form.doctor, department: form.department,
      diagnosis: form.diagnosis, phone: form.phone, email: form.email,
      address: form.address || '—', insurance: form.insurance || '—',
      status: 'pending', admitted: new Date().toISOString().split('T')[0],
      nextAppt: 'TBD', weight: '—', height: '—', dob: '—',
    }
    addPatient(patient)
    toast('success', 'Patient added', `${form.name} has been registered`)
    onClose()
  }

  const Field = ({ label, k, type = 'text', opts }: { label: string; k: keyof NewPatientForm; type?: string; opts?: string[] }) => (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-wider text-text-2 mb-1.5">{label}</label>
      {opts ? (
        <select value={form[k]} onChange={(e) => set(k, e.target.value)} className="input-field">
          {opts.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} value={form[k]} placeholder={label} onChange={(e) => set(k, e.target.value)} className="input-field" />
      )}
    </div>
  )

  return (
    <Modal title="Add New Patient" onClose={onClose} footer={
      <>
        <button onClick={onClose} className="btn-outline">Cancel</button>
        <button onClick={handleSubmit} className="btn-primary !py-2.5 !px-6 !w-auto">Add Patient</button>
      </>
    }>
      <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
        <Field label="Full Name *" k="name" />
        <Field label="Age *" k="age" type="number" />
        <Field label="Gender" k="gender" opts={['Female','Male','Other']} />
        <Field label="Blood Type" k="blood" opts={['A+','A-','B+','B-','O+','O-','AB+','AB-']} />
        <Field label="Assigned Doctor *" k="doctor" />
        <Field label="Department" k="department" />
        <Field label="Diagnosis" k="diagnosis" />
        <Field label="Phone" k="phone" type="tel" />
        <Field label="Email" k="email" type="email" />
        <Field label="Insurance" k="insurance" />
      </div>
    </Modal>
  )
}

// ── Patient Grid Card ──────────────────────────────────────
function PatientGridCard({ patient, onClick }: { patient: Patient; onClick: () => void }) {
  return (
    <div onClick={onClick}
      className="card p-5 cursor-pointer hover:border-primary hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(79,139,255,0.15)] transition-all">
      <div className="flex items-start justify-between mb-3">
        <Avatar name={patient.name} color={patient.color} size="md" />
        <StatusChip status={patient.status} />
      </div>
      <p className="text-[15px] font-bold mt-3">{patient.name}</p>
      <p className="text-xs text-text-3">{patient.id}</p>
      <div className="grid grid-cols-2 gap-2 mt-3">
        {[['Age', `${patient.age} yrs`], ['Blood', patient.blood], ['Dept', patient.department], ['Gender', patient.gender]].map(([l, v]) => (
          <div key={l}>
            <p className="text-[10px] uppercase tracking-wider text-text-3">{l}</p>
            <p className="text-[13px] font-medium mt-0.5">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
        <p className="text-xs text-text-2">
          <span className="text-primary">{patient.doctor}</span>
        </p>
        <p className="text-[11px] text-text-3">Next: {patient.nextAppt}</p>
      </div>
    </div>
  )
}

// ── Main Page ──────────────────────────────────────────────
export default function PatientsPage() {
  const { patients, patientView, searchQuery, setView, setSearch, selectPatient } = useAppStore((s) => ({
    patients: s.patients, patientView: s.patientView,
    searchQuery: s.searchQuery, setView: s.setView,
    setSearch: s.setSearch, selectPatient: s.selectPatient,
  }))
  const [showAdd, setShowAdd] = useState(false)

  const filtered = useMemo(() =>
    patients.filter((p) => {
      const q = searchQuery.toLowerCase()
      return p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.doctor.toLowerCase().includes(q) || p.department.toLowerCase().includes(q)
    }), [patients, searchQuery])

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row items-center gap-3 mb-5">
        {/* Search */}
        <div className="flex items-center gap-2.5 bg-surface border border-border rounded-xl px-3.5 w-full md:flex-1 md:max-w-sm">
          <span className="text-text-3 flex items-center justify-center [&>svg]:w-[18px] [&>svg]:h-[18px]">
            <Icons.Search />
          </span>
          <input value={searchQuery} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search patients, IDs, doctors…"
            className="bg-transparent border-none outline-none text-sm text-text placeholder:text-text-3 py-2.5 w-full" />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto md:ml-auto overflow-x-auto pb-1 md:pb-0">
          <span className="text-sm text-text-3 whitespace-nowrap hidden sm:inline">{filtered.length} patients</span>

          {/* View toggle */}
          <div className="flex bg-surface border border-border rounded-[10px] overflow-hidden ml-auto md:ml-0">
            {(['grid', 'list'] as const).map((v) => (
              <button key={v} onClick={() => setView(v)}
                className={cn('px-3 py-2 text-base transition-all flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5', patientView === v ? 'bg-primary text-white' : 'text-text-3 hover:text-text')}>
                {v === 'grid' ? <Icons.Grid /> : <Icons.List />}
              </button>
            ))}
          </div>

          <button onClick={() => setShowAdd(true)} className="btn-primary !py-2.5 !px-4 !w-auto flex items-center gap-1.5 text-sm whitespace-nowrap">
            + Add Patient
          </button>
        </div>
      </div>

      {/* Grid View */}
      {patientView === 'grid' && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
          {filtered.map((p) => <PatientGridCard key={p.id} patient={p} onClick={() => selectPatient(p)} />)}
        </div>
      )}

      {/* List View */}
      {patientView === 'list' && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {['Patient', 'Age', 'Department', 'Doctor', 'Diagnosis', 'Status', 'Next Appt', 'Actions'].map((h) => (
                  <th key={h} className="text-left text-[11px] font-semibold uppercase tracking-wider text-text-3 px-4 pb-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="space-y-2">
              {filtered.map((p) => (
                <tr key={p.id} onClick={() => selectPatient(p)}
                  className="cursor-pointer group">
                  <td className="px-4 py-3.5 bg-bg-2 border-y border-l border-border rounded-l-xl group-hover:bg-surface transition-colors">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={p.name} color={p.color} size="sm" />
                      <div>
                        <p className="text-sm font-semibold">{p.name}</p>
                        <p className="text-xs text-text-3">{p.id}</p>
                      </div>
                    </div>
                  </td>
                  {[`${p.age} yrs`, p.department, p.doctor, p.diagnosis].map((v, i) => (
                    <td key={i} className="px-4 py-3.5 bg-bg-2 border-y border-border text-sm text-text-2 group-hover:bg-surface transition-colors">{v}</td>
                  ))}
                  <td className="px-4 py-3.5 bg-bg-2 border-y border-border group-hover:bg-surface transition-colors">
                    <StatusChip status={p.status} />
                  </td>
                  <td className="px-4 py-3.5 bg-bg-2 border-y border-border text-sm text-text-2 group-hover:bg-surface transition-colors">{p.nextAppt}</td>
                  <td className="px-4 py-3.5 bg-bg-2 border-y border-r border-border rounded-r-xl group-hover:bg-surface transition-colors">
                    <div className="flex gap-1.5">
                      {[<Icons.Eye key="eye" />, <Icons.Edit key="edit" />].map((icon, i) => (
                        <button key={i} onClick={(e) => { e.stopPropagation(); if (i === 0) selectPatient(p) }}
                          className="w-7 h-7 rounded-lg bg-surface border border-border flex items-center justify-center text-text-2 hover:bg-primary hover:border-primary hover:text-white transition-all [&>svg]:w-4 [&>svg]:h-4">
                          {icon}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-text-3">
          <div className="mb-3 text-text-2 [&>svg]:w-10 [&>svg]:h-10"><Icons.Search /></div>
          <p className="text-sm">No patients match your search</p>
        </div>
      )}

      {showAdd && <AddPatientModal onClose={() => setShowAdd(false)} />}
    </div>
  )
}
