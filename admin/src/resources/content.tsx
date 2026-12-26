import { useState, useEffect } from 'react'
import { useUpdate, useNotify, SimpleForm, TextInput, BooleanInput, SaveButton, Toolbar, Loading } from 'react-admin'
import ImageUploadInput from '../components/ImageUploadInput'
import { MultiImageUploadInput } from '../components/MultiImageUploadInput'

export const ContentEdit = () => {
  const [record, setRecord] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [update] = useUpdate()
  const notify = useNotify()

  useEffect(() => {
    fetch('/api/content').then(res => res.json()).then(data => { setRecord(data); setIsLoading(false) }).catch(() => setIsLoading(false))
  }, [])

  if (isLoading) return <Loading />
  if (!record) return <div style={{ padding: 20 }}>Ошибка загрузки</div>

  const handleSubmit = async (values: any) => {
    try {
      await update('content', { id: record.id, data: values })
      notify('Контент сохранён', { type: 'success' })
    } catch (err) { notify('Ошибка при сохранении', { type: 'error' }) }
  }

  return (
    <SimpleForm onSubmit={handleSubmit} defaultValues={record} toolbar={<Toolbar><SaveButton /></Toolbar>}>
      <TextInput source="heroTitle" label="Заголовок (ковер)" fullWidth />
      <TextInput source="heroSubtitle" label="Подзаголовок" fullWidth />
      <ImageUploadInput source="heroImageUrl" label="Изображение (ковер)" />
      <TextInput source="eventDateText" label="Текст даты и времени" fullWidth />
      <TextInput source="eventDateTimestamp" label="Дата для таймера (YYYY-MM-DDTHH:mm:ss)" fullWidth />
      <TextInput source="aboutTitle" label="Заголовок 'О фестивале'" fullWidth multiline />
      <TextInput source="aboutDescription" label="Описание 'О фестивале'" multiline fullWidth />
      <MultiImageUploadInput source="aboutImages" label="Карусель 'О фестивале'" />
      
      <BooleanInput source="streamActive" label="Трансляция активна" />
      <TextInput source="streamUrl" label="URL для iframe трансляции" fullWidth />
      <BooleanInput source="announcementActive" label="Показывать бегущую строку" />
      <TextInput source="announcementText" label="Текст бегущей строки" multiline fullWidth />
    </SimpleForm>
  )
}