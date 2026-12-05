import { StatusPage } from '@/components/common/StatusPage'

function Custom403() {
  return (
    <StatusPage
      code="403"
      eyebrow="Access restricted"
      title="This space is private."
      message="You do not have permission to view this page. Return to the beginning or continue exploring our wellness collection."
    />
  )
}

export default Custom403