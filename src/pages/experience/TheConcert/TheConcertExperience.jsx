import { useState } from 'react'
import { ROLES, VENUES } from './roleData'
import RoleSelection from './RoleSelection'
import VenueSelection from './VenueSelection'
import BackstageSequence from './BackstageSequence'
import StageSimulation from './StageSimulation'
import ConcertEncore from './ConcertEncore'

export default function TheConcertExperience() {
  const [step, setStep] = useState('role-select') // 'role-select' | 'venue-select' | 'backstage' | 'stage' | 'encore'
  const [selectedRole, setSelectedRole] = useState(ROLES[0])
  const [selectedVenue, setSelectedVenue] = useState(VENUES[2]) // Stadium default
  const [performanceStats, setPerformanceStats] = useState(null)

  const handleCompleteShow = (stats) => {
    setPerformanceStats(stats)
    setStep('encore')
  }

  const handleRestart = () => {
    setStep('backstage')
  }

  const handleSwitchRole = () => {
    setStep('role-select')
  }

  return (
    <div className="min-h-[80vh] py-4">
      {step === 'role-select' && (
        <RoleSelection
          selectedRole={selectedRole}
          onSelectRole={(role) => setSelectedRole(role)}
          onContinue={() => setStep('venue-select')}
        />
      )}

      {step === 'venue-select' && (
        <VenueSelection
          selectedRole={selectedRole}
          selectedVenue={selectedVenue}
          onSelectVenue={(venue) => setSelectedVenue(venue)}
          onBack={() => setStep('role-select')}
          onContinue={() => setStep('backstage')}
        />
      )}

      {step === 'backstage' && (
        <BackstageSequence
          selectedRole={selectedRole}
          selectedVenue={selectedVenue}
          onWalkOnStage={() => setStep('stage')}
          onBack={() => setStep('venue-select')}
        />
      )}

      {step === 'stage' && (
        <div className="max-w-5xl mx-auto px-4">
          <StageSimulation
            selectedRole={selectedRole}
            selectedVenue={selectedVenue}
            onCompleteShow={handleCompleteShow}
          />
        </div>
      )}

      {step === 'encore' && performanceStats && (
        <ConcertEncore
          stats={performanceStats}
          onRestart={handleRestart}
          onSwitchRole={handleSwitchRole}
        />
      )}
    </div>
  )
}
