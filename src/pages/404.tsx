import { StatusPage } from '@/components/common/StatusPage'

function Custom404() {
  return (
    <StatusPage
      code="404"
      eyebrow="Page not found"
      title="This page has gone quiet."
      message="The page you are looking for may have moved or no longer exists. Start again from home or browse our current products."
    />
  )
}

export default Custom404