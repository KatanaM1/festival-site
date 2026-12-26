import { Admin, Resource } from 'react-admin'
import { dataProvider } from './dataProvider'
import { authProvider } from './authProvider'
import { ContentEdit } from './resources/content'
import { HeadlinerList, HeadlinerEdit, HeadlinerCreate } from './resources/headliners'
import { GalleryList, GalleryEdit, GalleryCreate } from './resources/gallery'

const App = () => (
  <Admin dataProvider={dataProvider} authProvider={authProvider} requireAuth>
    <Resource name="content" list={ContentEdit} />
    <Resource name="headliners" options={{ label: 'Артисты (Лайнап)' }} list={HeadlinerList} edit={HeadlinerEdit} create={HeadlinerCreate} />
    <Resource name="gallery" options={{ label: 'Фотогалерея' }} list={GalleryList} edit={GalleryEdit} create={GalleryCreate} />
  </Admin>
)

export default App