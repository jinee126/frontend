import ContentFormTable from './content-form-table'

export default function ContentCreatePage() {
  return (
    <main>
      <div className="main-inner page">
        {/* TODO: 공용 PageTitleBox 생기면 교체 */}
        <h2>안내문구 등록</h2>

        <div className="bg-box mt-36">
          <ContentFormTable />
        </div>
      </div>
    </main>
  )
}
