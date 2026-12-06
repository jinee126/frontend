import classNames from 'classnames'
import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { useGetReceivers } from '@/queries/receiver'
import type { Receiver } from '@/types/receiver'
import styles from './receiver-select-popup.module.scss'

interface ReceiverSelectPopupProps {
  isOpen: boolean
  // 팝업을 다시 열 때 이전에 선택했던 수신자를 체크 상태로 복원하기 위한 초기값
  initialSelectedIds?: number[]
  onCancel: () => void
  onConfirm: (selected: Receiver[]) => void
}

export default function ReceiverSelectPopup({
  isOpen,
  initialSelectedIds = [],
  onCancel,
  onConfirm,
}: ReceiverSelectPopupProps) {
  const { data: receivers = [], isLoading, isError } = useGetReceivers()

  const [keyword, setKeyword] = useState('')
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())

  // 팝업이 열릴 때마다 검색어를 초기화하고 선택 상태를 초기값으로 복원한다.
  useEffect(() => {
    if (isOpen) {
      setKeyword('')
      setSelectedIds(new Set(initialSelectedIds))
    }
  }, [isOpen, initialSelectedIds])

  // 알림 허용(recvYn === 'Y') 수신자만 발송 대상으로 선택할 수 있다.
  const isSelectable = (receiver: Receiver) => receiver.recvYn === 'Y'

  // 이름 또는 이메일에 검색어가 포함된 수신자만 노출한다.
  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase()
    if (!q) return receivers
    return receivers.filter(
      (r) => r.name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q),
    )
  }, [receivers, keyword])

  const selectableFiltered = filtered.filter(isSelectable)
  const isAllSelected =
    selectableFiltered.length > 0 && selectableFiltered.every((r) => selectedIds.has(r.id))

  function toggleOne(receiver: Receiver) {
    if (!isSelectable(receiver)) return
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(receiver.id)) next.delete(receiver.id)
      else next.add(receiver.id)
      return next
    })
  }

  // 현재 검색 결과 안의 선택 가능한 수신자를 전체 선택/해제한다.
  function toggleAll() {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (isAllSelected) {
        for (const r of selectableFiltered) next.delete(r.id)
      } else {
        for (const r of selectableFiltered) next.add(r.id)
      }
      return next
    })
  }

  function handleConfirm() {
    const selected = receivers.filter((r) => selectedIds.has(r.id))
    onConfirm(selected)
  }

  if (!isOpen) return null

  return (
    <div className={styles.popWrap} onClick={onCancel}>
      <div className={styles.popContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.popHead}>
          <h3>수신자 선택</h3>
          <button type="button" className={styles.popClose} onClick={onCancel} aria-label="닫기">
            ×
          </button>
        </div>

        <div className={styles.popBody}>
          <div className={styles.searchRow}>
            <label htmlFor="receiver-search">이름/이메일 검색</label>
            <input
              id="receiver-search"
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="이름 또는 이메일을 입력하세요."
            />
          </div>

          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.colCheck}>
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={toggleAll}
                      disabled={selectableFiltered.length === 0}
                      aria-label="전체 선택"
                    />
                  </th>
                  <th>이름</th>
                  <th>이메일</th>
                  <th className={styles.colRecv}>알림 허용</th>
                </tr>
              </thead>
              <tbody>
                {isLoading && (
                  <tr>
                    <td colSpan={4} className={styles.empty}>
                      불러오는 중입니다...
                    </td>
                  </tr>
                )}

                {isError && !isLoading && (
                  <tr>
                    <td colSpan={4} className={styles.empty}>
                      수신자 목록을 불러오지 못했습니다.
                    </td>
                  </tr>
                )}

                {!isLoading && !isError && filtered.length === 0 && (
                  <tr>
                    <td colSpan={4} className={styles.empty}>
                      검색 결과가 없습니다.
                    </td>
                  </tr>
                )}

                {!isLoading &&
                  !isError &&
                  filtered.map((receiver) => {
                    const selectable = isSelectable(receiver)
                    const checked = selectedIds.has(receiver.id)
                    return (
                      <tr
                        key={receiver.id}
                        className={classNames({
                          [styles.disabledRow]: !selectable,
                          [styles.checkedRow]: checked,
                        })}
                        onClick={() => toggleOne(receiver)}
                      >
                        <td className={styles.colCheck}>
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={!selectable}
                            onChange={() => toggleOne(receiver)}
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${receiver.name} 선택`}
                          />
                        </td>
                        <td>{receiver.name}</td>
                        <td>{receiver.email}</td>
                        <td className={styles.colRecv}>
                          <span
                            className={classNames(styles.badge, {
                              [styles.badgeOn]: selectable,
                              [styles.badgeOff]: !selectable,
                            })}
                          >
                            {receiver.recvYn}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.popFoot}>
          <span className={styles.count}>
            선택 <strong>{selectedIds.size}</strong>명
          </span>
          <div className={styles.btnWrap}>
            <Button className="bdc" onClick={onCancel}>
              취소
            </Button>
            <Button className="bk" onClick={handleConfirm} disabled={selectedIds.size === 0}>
              선택 완료
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
