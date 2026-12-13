import { useParams } from 'react-router'
import { testApi } from '@/entities/test'
import { resultApi } from '@/entities/result'
import { StartTest } from '@/features/start-test'
import { Resource } from '@/shared/ui/Async'
import { TestCatalog } from '@/widgets/test-catalog'

export function TestsPage() {
  const { id } = useParams()
  if (id)
    return (
      <Resource query={testApi.details(id)}>
        {(test) => <StartTest test={test} />}
      </Resource>
    )
  return (
    <Resource query={testApi.list}>
      {(tests) => (
        <Resource query={resultApi.history}>
          {(history) => <TestCatalog tests={tests} history={history} />}
        </Resource>
      )}
    </Resource>
  )
}
