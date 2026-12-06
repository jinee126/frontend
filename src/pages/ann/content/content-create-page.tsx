import { useNavigate } from 'react-router'
import { useCreateAnnContent } from '@/queries/ann-content'
import { $alertModal } from '@/stores/alert-modal'
import ContentFormTable from './content-form-table'

export default function ContentCreatePage() {
  const navigate = useNavigate()
  const { mutate: createContent } = useCreateAnnContent()

  return (
    <main>
      <div className="main-inner page">
        {/* TODO: 공용 PageTitleBox 생기면 교체 */}
        <h2>안내문구 등록</h2>

        <div className="bg-box mt-36">
          <ContentFormTable
            onSubmit={(payload) =>
              createContent(payload, {
                onSuccess: () => {
                  $alertModal.set({
                    isOpen: true,
                    message: '안내문구가 등록되었습니다.',
                    // 확인 시 목록으로 이동
                    onCloseAction: () => navigate('/ann/content'),
                  })
                },
                onError: () => {
                  $alertModal.set({
                    isOpen: true,
                    message: '안내문구 등록 중 오류가 발생했습니다.',
                  })
                },
              })
            }
          />
        </div>
      </div>
    </main>
  )
}
