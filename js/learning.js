/* Liên kết EcoScan → EcoImpact → EcoSolution */

(() => {

    const E = ECO;
    const { $, item, esc, data } = E;

    let context = null;

    E.options(
        'solution-item',
        data.items,
        'unknown'
    );

    // =====================================================
    // MODULE 2
    // =====================================================

    function impact() {

        const x =
            item(
                $('decomp-item').value
            );

        $('impact-profile').innerHTML = `
            <h3>${esc(x.name)}</h3>

            <p>
                ${esc(x.risk)}
            </p>

            <p>
                <strong>Mốc tham khảo:</strong>
                ${esc(x.time)}
            </p>

            ${E.sources(x.sources)}
        `;
    }

    // =====================================================
    // MODULE 3
    // =====================================================

    function solution() {

        const x =
            item(
                $('solution-item').value
            );

        const c =
            context?.id === x.id
                ? context
                : null;

        const d =
            E.decision(
                x,
                c?.condition || 'unknown',
                c?.accept || 'unknown'
            );

        $('solution-context').className =
            'result ' + d.tone;

        if (E.solutionAdviceHTML) {

            $('solution-context').innerHTML =
                E.solutionAdviceHTML(
                    x,
                    c,
                    d
                );

        } else {

            $('solution-context').innerHTML = `
                <h3>${esc(x.name)}</h3>

                <p>
                    <strong>Hành động:</strong>
                    ${esc(x.action)}
                </p>

                ${E.sources(x.sources)}
            `;
        }
    }

    // =====================================================
    // XAC NHAN TU MODULE 1
    // =====================================================

    function syncButtons() {

        const ready =
            $('scan-confirm').checked;

        $('scan-impact').disabled =
            !ready;

        $('scan-solution').disabled =
            !ready;
    }

    function capture() {

        if (
            !$('scan-confirm').checked
        ) {
            return false;
        }

        const id =
            $('scan-item').value;

        const last =
            E.scan.getLast();

        context = {
            id,

            condition:
                $('scan-condition').value,

            accept:
                $('scan-accept').value,

            ai:
                !!last &&
                last.id === id
        };

        // GUI SANG MODULE 2

        $('decomp-item').value =
            id;

        $('decomp-item')
            .dispatchEvent(
                new Event('input')
            );

        // GUI SANG MODULE 3

        $('solution-item').value =
            id;

        $('solution-item')
            .dispatchEvent(
                new Event('change')
            );

        solution();

        return true;
    }

    $('scan-confirm')
        .addEventListener(
            'change',
            () => {

                syncButtons();

                if (
                    $('scan-confirm').checked
                ) {
                    capture();
                }
            }
        );

    new MutationObserver(
        syncButtons
    ).observe(
        $('scan-result'),
        {
            childList: true,
            subtree: true
        }
    );

    $('scan-save')
        .addEventListener(
            'click',
            capture
        );

    $('scan-impact').onclick =
        () => {

            if (capture()) {
                E.route('decomp');
            }
        };

    $('scan-solution').onclick =
        () => {

            if (capture()) {
                E.route('solutions');
            }
        };

    $('decomp-item')
        .addEventListener(
            'input',
            impact
        );

    $('decomp-item')
        .addEventListener(
            'change',
            impact
        );

    $('solution-item')
        .addEventListener(
            'change',
            solution
        );

    $('impact-solution').onclick =
        () => {

            $('solution-item').value =
                $('decomp-item').value;

            solution();

            E.route('solutions');
        };

    impact();

    solution();

    syncButtons();

})();
