(function () {
	var editMode = document.body.classList.contains('has-edit-mode-menu');

	if (editMode || window.__gtdModalInitialized) {
		return;
	}

	window.__gtdModalInitialized = true;

	function getModal(modalId) {
		return document.querySelector('[data-gtd-modal-id="' + modalId + '"]');
	}

	function openModal(modal) {
		if (!modal) {
			return;
		}

		modal.classList.add('is-open');
		document.body.classList.add('gtd-modal-open');
	}

	function closeModal(modal) {
		if (!modal || modal.classList.contains('is-closing')) {
			return;
		}

		modal.classList.add('is-closing');

		modal.querySelector('.gtd-modal__panel').addEventListener('animationend', function onPanelOut() {
			modal.querySelector('.gtd-modal__panel').removeEventListener('animationend', onPanelOut);
			modal.classList.remove('is-open', 'is-closing');

			if (!document.querySelector('.gtd-modal.is-open')) {
				document.body.classList.remove('gtd-modal-open');
			}
		});
	}

	document.addEventListener('click', function (event) {
		var toggler = event.target.closest('[data-gtd-modal-target]');
		var closeButton = event.target.closest('[data-gtd-modal-close]');

		if (toggler) {
			event.preventDefault();
			event.stopPropagation();
			openModal(getModal(toggler.getAttribute('data-gtd-modal-target')));
			return;
		}

		if (closeButton) {
			event.preventDefault();
			closeModal(closeButton.closest('[data-gtd-modal-id]'));
		}
	});

	document.addEventListener('keydown', function (event) {
		if (event.key === 'Escape') {
			closeModal(document.querySelector('.gtd-modal.is-open'));
			return;
		}

		var toggler = event.target.closest('[data-gtd-modal-target]');

		if (toggler && (event.key === 'Enter' || event.key === ' ')) {
			event.preventDefault();
			openModal(getModal(toggler.getAttribute('data-gtd-modal-target')));
		}
	});
}());
