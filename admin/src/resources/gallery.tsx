import {
  List,
  Datagrid,
  TextField,
  NumberField,
  ImageField,
  Edit,
  Create,
  SimpleForm,
  NumberInput,
  CreateButton,
  TopToolbar,
} from 'react-admin'
import ImageUploadInput from '../components/ImageUploadInput'
import { BulkGalleryUpload } from './BulkGalleryUpload'

const GalleryActions = () => (
  <TopToolbar>
    <BulkGalleryUpload />
    <CreateButton label="Добавить одно" />
  </TopToolbar>
)

const CustomEmpty = () => (
  <div style={{ textAlign: 'center', padding: '40px 20px' }}>
    <h3 style={{ marginBottom: '20px', color: '#555' }}>В галерее пока нет фотографий</h3>
    <BulkGalleryUpload />
  </div>
)

export const GalleryList = () => (
  <List actions={<GalleryActions />} empty={<CustomEmpty />}>
    <Datagrid rowClick="edit">
      <ImageField source="url" title="url" label="Фото" />
      <TextField source="url" label="URL" />
      <NumberField source="order" label="Порядок" />
    </Datagrid>
  </List>
)

export const GalleryEdit = () => (
  <Edit>
    <SimpleForm>
      <ImageUploadInput source="url" label="Фото" />
      <NumberInput source="order" label="Порядок (0 = первый)" />
    </SimpleForm>
  </Edit>
)

export const GalleryCreate = () => (
  <Create>
    <SimpleForm>
      <ImageUploadInput source="url" label="Фото" />
      <NumberInput source="order" label="Порядок (0 = первый)" defaultValue={0} />
    </SimpleForm>
  </Create>
)