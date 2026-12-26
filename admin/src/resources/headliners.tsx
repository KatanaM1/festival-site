import { List, Datagrid, TextField, NumberField, BooleanField, Edit, Create, SimpleForm, TextInput, NumberInput, BooleanInput } from 'react-admin'
import ImageUploadInput from '../components/ImageUploadInput'

export const HeadlinerList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="name" label="Имя" />
      <BooleanField source="isHeadliner" label="Хедлайнер" />
      <NumberField source="order" label="Порядок" />
    </Datagrid>
  </List>
)

export const HeadlinerEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="name" label="Имя" fullWidth />
      <BooleanInput source="isHeadliner" label="Это хедлайнер? (Главная сцена)" />
      <TextInput source="description" label="Описание" multiline fullWidth />
      <ImageUploadInput source="imageUrl" label="Фото артиста" />
      <NumberInput source="order" label="Порядок" />
    </SimpleForm>
  </Edit>
)

export const HeadlinerCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" label="Имя" fullWidth />
      <BooleanInput source="isHeadliner" label="Это хедлайнер? (Главная сцена)" />
      <TextInput source="description" label="Описание" multiline fullWidth />
      <ImageUploadInput source="imageUrl" label="Фото артиста" />
      <NumberInput source="order" label="Порядок" defaultValue={0} />
    </SimpleForm>
  </Create>
)