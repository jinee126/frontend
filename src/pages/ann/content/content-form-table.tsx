import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { useAppForm } from '@/hooks/form'
import { useCreateAnnContent } from '@/queries/ann-content'
import { AnnContentSchema } from '@/schema/ann-content'
import { $alertModal } from '@/stores/alert-modal'
import { $authUser } from '@/stores/auth-user'
import type { AnnContentRequest, ContentType } from '@/types/ann-content'
import type { Receiver } from '@/types/receiver'
import styles from './content-form-table.module.scss'
import ReceiverSelectPopup from './receiver-select-popup'
import { NOTICE_TYPE_SELECT_OPTION } from './select-options'

export default function ContentFormTable() {
  const navigate = useNavigate()
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const { mutate: postMutate, isPending } = useCreateAnnContent()

  const form = useAppForm({
    defaultValues: {
      title: '',
      type: '' as ContentType,
      content: '',
      // 화면(칩) 표시용 선택 목록. 전송 시 receiverIds로 변환한다.
      receivers: [] as Receiver[],
    },
    validators: {
      onChange: AnnContentSchema,
    },
    // [디버그] 검증 실패로 onSubmit이 안 불리는지 확인. 확인 후 삭제.
    onSubmitInvalid: ({ formApi }) => {
      const errs = Object.entries(formApi.state.fieldMeta)
        .filter(([, meta]) => meta.errors.length > 0)
        .map(([name, meta]) => `${name}: ${meta.errors.map((e) => e?.message ?? e).join(', ')}`)
      alert('[디버그] 검증 실패로 저장이 막혔습니다:\n' + (errs.join('\n') || '(상세 없음)'))
    },
    onSubmit: ({ value }) => {
      const payload: AnnContentRequest = {
        title: value.title,
        type: value.type,
        content: value.content,
        // creator는 로그인 사용자로 채운다.
        creator: $authUser.get()?.userName ?? '',
        // Receiver.id(number) → List<Long>(number[])
        receiverIds: value.receivers.map((r) => r.id),
      }
      // 등록 뮤테이션. 성공/실패 알림은 react-query 콜백에서 처리한다.
      postMutate(payload, {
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
    },
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <table className={styles.table}>
        <tbody>
          <tr>
            <th>
              제목 <span className={styles.req}>*</span>
            </th>
            <td>
              <form.AppField name="title">
                {(field) => <field.Input placeholder="제목을 입력하세요." />}
              </form.AppField>
            </td>
          </tr>

          <tr>
            <th>
              유형 <span className={styles.req}>*</span>
            </th>
            <td>
              <form.AppField name="type">
                {(field) => (
                  <field.CustomSelect placeholder="선택하세요" options={NOTICE_TYPE_SELECT_OPTION} />
                )}
              </form.AppField>
            </td>
          </tr>

          <tr>
            <th>
              대상 <span className={styles.req}>*</span>
            </th>
            <td>
              <form.AppField name="receivers">
                {(field) => (
                  <div className={styles.targetField}>
                    <div className={styles.targetHead}>
                      <span className={styles.targetCount}>
                        {field.state.value.length > 0 ? (
                          <>
                            선택 <strong>{field.state.value.length}</strong>명
                          </>
                        ) : (
                          <span className={styles.placeholder}>수신자를 선택하세요</span>
                        )}
                      </span>
                      <Button className="bdc" onClick={() => setIsPopupOpen(true)}>
                        수신자 선택
                      </Button>
                    </div>

                    {field.state.value.length > 0 && (
                      <ul className={styles.chips}>
                        {field.state.value.map((receiver) => (
                          <li key={receiver.id} className={styles.chip}>
                            <span>{receiver.name}</span>
                            <button
                              type="button"
                              aria-label={`${receiver.name} 제거`}
                              onClick={() =>
                                field.handleChange(
                                  field.state.value.filter((r) => r.id !== receiver.id),
                                )
                              }
                            >
                              ×
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}

                    {field.state.meta.errors.length > 0 && (
                      <p className={styles.error}>{field.state.meta.errors[0]?.message}</p>
                    )}

                    <ReceiverSelectPopup
                      isOpen={isPopupOpen}
                      initialSelectedIds={field.state.value.map((r) => r.id)}
                      onCancel={() => setIsPopupOpen(false)}
                      onConfirm={(selected) => {
                        field.handleChange(selected)
                        setIsPopupOpen(false)
                      }}
                    />
                  </div>
                )}
              </form.AppField>
            </td>
          </tr>

          <tr>
            <th>
              내용 <span className={styles.req}>*</span>
            </th>
            <td>
              <form.AppField name="content">
                {(field) => (
                  <div className={styles.contentField}>
                    <textarea
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      placeholder="내용을 입력하세요."
                      rows={8}
                    />
                    {field.state.meta.errors.length > 0 && (
                      <p className={styles.error}>{field.state.meta.errors[0]?.message}</p>
                    )}
                  </div>
                )}
              </form.AppField>
            </td>
          </tr>
        </tbody>
      </table>

      <div className={styles.footer}>
        <Button type="submit" className="bk" disabled={isPending}>
          {isPending ? '저장 중...' : '저장'}
        </Button>
      </div>
    </form>
  )
}
