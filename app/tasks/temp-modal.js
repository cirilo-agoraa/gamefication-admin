      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          resetForm();
        }}
        title={
          modalMode === 'create' ? 'Nova Tarefa' :
          modalMode === 'edit' ? 'Editar Tarefa' : 
          'Detalhes da Tarefa'
        }
        size="md"
      >
        {modalMode === 'view' ? (
          <ModalContent>
            <div className={styles.taskDetails}>
              <div className={styles.detailHeader}>
                <h3>{selectedTask?.title}</h3>
                <div className={styles.detailHeaderRight}>
                  <span className={`${styles.status} ${selectedTask?.isActive ? styles.statusActive : styles.statusInactive}`}>
                    {selectedTask?.isActive ? 'Ativa' : 'Inativa'}
                  </span>
                  <span className={styles.pointsBadge}>{selectedTask?.points} pontos</span>
                </div>
              </div>
              <div className={styles.detailsGrid}>
                <div className={styles.detailColumn}>
                  <div className={styles.detailGroup}>
                    <div className={styles.detailLabel}>Descrição</div>
                    <div className={styles.detailValue}>{selectedTask?.description || 'Sem descrição'}</div>
                  </div>
                  <div className={styles.detailGroup}>
                    <div className={styles.detailLabel}>Categoria</div>
                    <div className={styles.detailValue}>
                      <span className={styles.cellCategory}>
                        {selectedTask?.category || 'Geral'}
                      </span>
                    </div>
                  </div>
                  <div className={styles.detailGroup}>
                    <div className={styles.detailLabel}>Dificuldade</div>
                    <div className={styles.detailValue}>
                      {(() => {
                        const difficultyMap = {
                          easy: { label: 'Fácil', className: styles.difficultyEasy },
                          medium: { label: 'Médio', className: styles.difficultyMedium },
                          hard: { label: 'Difícil', className: styles.difficultyHard }
                        };
                        const difficulty = difficultyMap[selectedTask?.difficulty] || 
                          { label: selectedTask?.difficulty || 'Médio', className: styles.difficultyMedium };
                        return <span className={difficulty.className}>{difficulty.label}</span>;
                      })()}
                    </div>
                  </div>
                </div>
                <div className={styles.detailColumn}>
                  <div className={styles.detailGroup}>
                    <div className={styles.detailLabel}>Status</div>
                    <div className={styles.detailValue}>
                      {selectedTask?.status === 'completed' ? 'Concluída' : 'Pendente'}
                    </div>
                  </div>
                  <div className={styles.detailGroup}>
                    <div className={styles.detailLabel}>Data de Vencimento</div>
                    <div className={styles.detailValue}>
                      {selectedTask?.dueDate 
                        ? new Date(selectedTask.dueDate).toLocaleDateString('pt-BR') 
                        : 'Sem prazo definido'}
                    </div>
                  </div>
                  <div className={styles.detailGroup}>
                    <div className={styles.detailLabel}>Tipo</div>
                    <div className={styles.detailValue}>
                      <div className={styles.cellType}>
                        {selectedTask?.isGeneral && <span className={styles.typeBadge}>Geral</span>}
                        {selectedTask?.isSprint && <span className={`${styles.typeBadge} ${styles.typeSprint}`}>Sprint</span>}
                        {selectedTask && !selectedTask.isGeneral && !selectedTask.isSprint && <span className={styles.typeBadge}>Específico</span>}
                      </div>
                    </div>
                  </div>
                  <div className={styles.detailGroup}>
                    <div className={styles.detailLabel}>Data de Criação</div>
                    <div className={styles.detailValue}>
                      {selectedTask?.createdAt 
                        ? new Date(selectedTask.createdAt).toLocaleDateString('pt-BR', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          }) 
                        : 'N/A'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <ModalActions>
              <div className={styles.modalActionsLeft}>
                <Button
                  onClick={() => {
                    if (window.confirm(`Tem certeza que deseja excluir a tarefa \"${selectedTask.title}\"?`)) {
                      handleDelete(selectedTask.id);
                      setShowModal(false);
                      resetForm();
                    }
                  }}
                  color="danger"
                >
                  Excluir
                </Button>
              </div>
              <div className={styles.modalActionsRight}>
                <Button
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  color="secondary"
                >
                  Fechar
                </Button>
                <Button
                  onClick={() => {
                    setModalMode('edit');
                    loadTaskForEdit(selectedTask.id);
                  }}
                  color="primary"
                >
                  Editar
                </Button>
              </div>
            </ModalActions>
          </ModalContent>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
            <ModalContent>
              <ModalFormGroup>
                <Input
                  label="Título"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                  disabled={modalLoading}
                />
                <Textarea
                  label="Descrição"
                  value={formData.description || ''}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={4}
                  disabled={modalLoading}
                />
                <ModalFormRow>
                  <Combo
                    label="Categoria"
                    value={formData.category || 'general'}
                    onChange={(e) => {
                      const value = e.target ? e.target.value : e;
                      setFormData({...formData, category: value});
                    }}
                    options={categories.length > 0 
                      ? categories.map(cat => ({ value: cat.id, label: cat.name }))
                      : [{ value: 'general', label: 'Geral' }]}
                    disabled={modalLoading}
                  />
                  <Select
                    label="Dificuldade"
                    value={formData.difficulty || 'easy'}
                    onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
                    options={difficultyOptions}
                    disabled={modalLoading}
                  />
                </ModalFormRow>
                <ModalFormRow>
                  <Input
                    label="Pontos"
                    type="number"
                    value={formData.points || 10}
                    onChange={(e) => setFormData({...formData, points: e.target.value})}
                    min="1"
                    disabled={modalLoading}
                  />
                  <Input
                    label="Data de Vencimento"
                    type="date"
                    value={formData.dueDate || ''}
                    onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                    disabled={modalLoading}
                  />
                </ModalFormRow>
                <div className={styles.checkboxGroup}>
                  <label className={styles.checkbox}>
                    <input
                      type="checkbox"
                      checked={formData.isActive}
                      onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                      disabled={modalLoading}
                    />
                    Tarefa Ativa
                  </label>
                  <label className={styles.checkbox}>
                    <input
                      type="checkbox"
                      checked={formData.isGeneral}
                      onChange={(e) => setFormData({...formData, isGeneral: e.target.checked})}
                      disabled={modalLoading}
                    />
                    Tarefa Geral (todos os departamentos)
                  </label>
                </div>
              </ModalFormGroup>
            </ModalContent>
            <ModalActions>
              <Button
                type="button"
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                color="secondary"
                disabled={modalLoading}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                color="primary"
                disabled={modalLoading}
              >
                {modalLoading ? (
                  <span className={styles.buttonLoading}>
                    <span className={styles.buttonSpinner}></span>
                    Salvando...
                  </span>
                ) : (
                  modalMode === 'edit' ? 'Salvar Alterações' : 'Criar Tarefa'
                )}
              </Button>
            </ModalActions>
          </form>
        )}
      </Modal>
