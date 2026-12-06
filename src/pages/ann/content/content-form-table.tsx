import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useAppForm } from '@/hooks/form'
import { $authUser } from '@/stores/auth-user'
import type { AnnContent, AnnContentRequest, ContentType } from '@/types/ann-content'
import type { Receiver } from '@/types/receiver'
import styles from './content-form-table.module.scss'
import ReceiverSelectPopup from './receiver-select-popup'
import { NOTICE_TYPE_SELECT_OPTION } from './select-options'

interface ContentFormTableProps {
  // 수정 모드일 때 기존 안내문구 값으로 초기화한다.
  content?: AnnContent
  onSubmit?: (payload: AnnContentRequest) => void
}

export default function ContentFormTable({ content, onSubmit }: ContentFormTableProps) {
  const [isPopupOpen, setIsPopupOpen] = useState(false)

  const form = useAppForm({
    defaultValues: {
      title: content?.title ?? '',
      type: (content?.type ?? '') as ContentType,
      content: content?.content ?? '',
      // 화면(칩) 표시용 선택 목록. 전송 시 receiverIds로 변환한다.
      receivers: [] as Receiver[],
    },
    onSubmit: ({ value }) => {
      const payload: AnnContentRequest = {
        title: value.title,
        type: value.type,
        content: value.content,
        // creator는 로그인 사용자로 채운다.
        creator: $authUser.get()?.userName ?? '',
        // Receiver.id(string) → List<Long>(number[])
        receiverIds: value.receivers.map((r) => Number(r.id)),
      }
      onSubmit?.(payload)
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
              <form.AppField
                name="title"
                validators={{
                  onChange: ({ value }) => (!value.trim() ? '제목을 입력하세요.' : undefined),
                }}
              >
                {(field) => <field.Input placeholder="제목을 입력하세요." />}
              </form.AppField>
            </td>
          </tr>

          <tr>
            <th>
              유형 <span className={styles.req}>*</span>
            </th>
            <td>
              <form.AppField
                name="type"
                validators={{
                  onChange: ({ value }) => (!value ? '유형을 선택하세요.' : undefined),
                }}
              >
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
              <form.AppField
                name="receivers"
                validators={{
                  onChange: ({ value }) =>
                    value.length === 0 ? '수신자를 1명 이상 선택하세요.' : undefined,
                }}
              >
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
                      <p className={styles.error}>{field.state.meta.errors.join(', ')}</p>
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
              <form.AppField
                name="content"
                validators={{
                  onChange: ({ value }) => (!value.trim() ? '내용을 입력하세요.' : undefined),
                }}
              >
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
                      <p className={styles.error}>{field.state.meta.errors.join(', ')}</p>
                    )}
                  </div>
                )}
              </form.AppField>
            </td>
          </tr>
        </tbody>
      </table>

      <div className={styles.footer}>
        <Button type="submit" className="bk">
          저장
        </Button>
      </div>
    </form>
  )
}
