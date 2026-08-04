import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { PATH } from '@/constants/Routes'
import { HomePage } from '@/pages/HomePage'
import { VariableDetailsPage } from '@/pages/VariableDetailsPage'
import { VariablesPage } from '@/pages/VariablesPage'
import { AppProviders } from '@/providers/AppProviders'

const App = () => (
  <AppProviders>
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={PATH.HOME} element={<HomePage />} />
        <Route path={PATH.VARIABLES} element={<VariablesPage />} />
        <Route path={PATH.VARIABLE_DETAILS} element={<VariableDetailsPage />} />
      </Route>
      <Route path={PATH.ANY} element={<Navigate to={PATH.HOME} replace />} />
    </Routes>
  </AppProviders>
)

export default App
