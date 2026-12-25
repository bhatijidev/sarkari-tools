/**
 * AllToolsInOne — Multi-Marketplace Seller Profit, GST ITC & RTO Calculator
 * Supports Meesho, Flipkart, Amazon IN/US, Etsy, and eBay (100% client-side)
 */
(function () {
  'use strict';

  const CURRENCY_SYM = { INR: '₹', USD: '$', GBP: '£', EUR: '€' };

  const PLATFORM_PRESETS = {
    meesho: {
      label: 'Meesho (0% Commission)',
      currency: 'INR',
      sellingPrice: 449,
      buyerShipping: 0,
      cogs: 185,
      packaging: 14,
      shippingPaid: 65,
      adCost: 20,
      commissionPct: 0,
      paymentPct: 0,
      fixedFee: 0,
      productGstPct: 5,
      feeGstPct: 18,
      returnPct: 14,
      returnLoss: 155,
      otherCost: 0,
      inclusiveGst: true,
      claimItc: true,
      offsiteAds: false
    },
    flipkart: {
      label: 'Flipkart (National Tier)',
      currency: 'INR',
      sellingPrice: 699,
      buyerShipping: 0,
      cogs: 240,
      packaging: 18,
      shippingPaid: 72,
      adCost: 35,
      commissionPct: 12,
      paymentPct: 2,
      fixedFee: 32,
      productGstPct: 18,
      feeGstPct: 18,
      returnPct: 12,
      returnLoss: 135,
      otherCost: 0,
      inclusiveGst: true,
      claimItc: true,
      offsiteAds: false
    },
    amazon_in: {
      label: 'Amazon.in (Easy Ship / FBA)',
      currency: 'INR',
      sellingPrice: 999,
      buyerShipping: 0,
      cogs: 360,
      packaging: 20,
      shippingPaid: 68,
      adCost: 65,
      commissionPct: 13,
      paymentPct: 0,
      fixedFee: 25,
      productGstPct: 12,
      feeGstPct: 18,
      returnPct: 8,
      returnLoss: 110,
      otherCost: 0,
      inclusiveGst: true,
      claimItc: true,
      offsiteAds: false
    },
    amazon_us: {
      label: 'Amazon.com (US FBA)',
      currency: 'USD',
      sellingPrice: 34.99,
      buyerShipping: 0,
      cogs: 7.50,
      packaging: 0.60,
      shippingPaid: 4.35,
      adCost: 4.20,
      commissionPct: 15,
      paymentPct: 0,
      fixedFee: 0,
      productGstPct: 0,
      feeGstPct: 0,
      returnPct: 4,
      returnLoss: 6.50,
      otherCost: 0.30,
      inclusiveGst: false,
      claimItc: false,
      offsiteAds: false
    },
    etsy: {
      label: 'Etsy (6.5% Tx + 3%+$0.25 + $0.20)',
      currency: 'USD',
      sellingPrice: 34,
      buyerShipping: 4.99,
      cogs: 9.00,
      packaging: 1.10,
      shippingPaid: 4.65,
      adCost: 2.50,
      commissionPct: 6.5,
      paymentPct: 3.0,
      fixedFee: 0.45,
      productGstPct: 0,
      feeGstPct: 0,
      returnPct: 2,
      returnLoss: 8.00,
      otherCost: 0,
      inclusiveGst: false,
      claimItc: false,
      offsiteAds: false
    },
    ebay: {
      label: 'eBay (13.25% FVF + $0.30)',
      currency: 'USD',
      sellingPrice: 68,
      buyerShipping: 6.00,
      cogs: 28.00,
      packaging: 1.50,
      shippingPaid: 6.20,
      adCost: 3.40,
      commissionPct: 13.25,
      paymentPct: 0,
      fixedFee: 0.30,
      productGstPct: 0,
      feeGstPct: 0,
      returnPct: 3,
      returnLoss: 9.50,
      otherCost: 0,
      inclusiveGst: false,
      claimItc: false,
      offsiteAds: false
    }
  };

  const SAMPLE_MAP = {
    meesho_kurti: { platform: 'meesho', sellingPrice: 449, buyerShipping: 0, cogs: 185, packaging: 14, shippingPaid: 65, adCost: 20, commissionPct: 0, paymentPct: 0, fixedFee: 0, productGstPct: 5, feeGstPct: 18, returnPct: 14, returnLoss: 155, otherCost: 0, inclusiveGst: true, claimItc: true, offsiteAds: false },
    flipkart_earbuds: { platform: 'flipkart', sellingPrice: 699, buyerShipping: 0, cogs: 240, packaging: 18, shippingPaid: 72, adCost: 35, commissionPct: 12, paymentPct: 2, fixedFee: 32, productGstPct: 18, feeGstPct: 18, returnPct: 12, returnLoss: 135, otherCost: 0, inclusiveGst: true, claimItc: true, offsiteAds: false },
    amazon_kitchen: { platform: 'amazon_in', sellingPrice: 999, buyerShipping: 0, cogs: 360, packaging: 20, shippingPaid: 68, adCost: 65, commissionPct: 13, paymentPct: 0, fixedFee: 25, productGstPct: 12, feeGstPct: 18, returnPct: 8, returnLoss: 110, otherCost: 0, inclusiveGst: true, claimItc: true, offsiteAds: false },
    etsy_jewelry: { platform: 'etsy', sellingPrice: 34, buyerShipping: 4.99, cogs: 9.00, packaging: 1.10, shippingPaid: 4.65, adCost: 2.50, commissionPct: 6.5, paymentPct: 3.0, fixedFee: 0.45, productGstPct: 0, feeGstPct: 0, returnPct: 2, returnLoss: 8.00, otherCost: 0, inclusiveGst: false, claimItc: false, offsiteAds: false },
    ebay_camera: { platform: 'ebay', sellingPrice: 68, buyerShipping: 6.00, cogs: 28.00, packaging: 1.50, shippingPaid: 6.20, adCost: 3.40, commissionPct: 13.25, paymentPct: 0, fixedFee: 0.30, productGstPct: 0, feeGstPct: 0, returnPct: 3, returnLoss: 9.50, otherCost: 0, inclusiveGst: false, claimItc: false, offsiteAds: false }
  };

  let activePlatform = 'meesho';
  let lastSolvedPrice = null;
  let lastCalc = null;

  const $ = (id) => document.getElementById(id);

  function readState(overrideSellingPrice) {
    const sellingPrice = overrideSellingPrice !== undefined ? overrideSellingPrice : (parseFloat($('mpSellingPrice').value) || 0);
    const buyerShipping = parseFloat($('mpBuyerShipping').value) || 0;
    const cogs = parseFloat($('mpCogs').value) || 0;
    const packaging = parseFloat($('mpPackaging').value) || 0;
    const shippingPaid = parseFloat($('mpShippingPaid').value) || 0;
    const adCost = parseFloat($('mpAdCost').value) || 0;
    const commissionPct = parseFloat($('mpCommissionPct').value) || 0;
    const paymentPct = parseFloat($('mpPaymentPct').value) || 0;
    const fixedFee = parseFloat($('mpFixedFee').value) || 0;
    const productGstPct = parseFloat($('mpProductGstPct').value) || 0;
    const feeGstPct = parseFloat($('mpFeeGstPct').value) || 0;
    const returnPct = parseFloat($('mpReturnPct').value) || 0;
    const returnLoss = parseFloat($('mpReturnLoss').value) || 0;
    const otherCost = parseFloat($('mpOtherCost').value) || 0;
    const inclusiveGst = $('mpPriceInclusiveGst').checked;
    const claimItc = $('mpClaimItc').checked;
    const offsiteAds = activePlatform === 'etsy' && $('mpEtsyOffsiteAds').checked;
    const currency = $('mpCurrencySelect').value || 'INR';

    return {
      sellingPrice, buyerShipping, cogs, packaging, shippingPaid, adCost,
      commissionPct, paymentPct, fixedFee, productGstPct, feeGstPct,
      returnPct, returnLoss, otherCost, inclusiveGst, claimItc, offsiteAds, currency
    };
  }

  function computeEconomics(s) {
    const grossOrderValue = s.sellingPrice + s.buyerShipping;

    // Marketplace commission & payment fees apply on total customer payment
    const commissionFee = grossOrderValue * (s.commissionPct / 100);
    const paymentFee = grossOrderValue * (s.paymentPct / 100);
    const offsiteAdsFee = s.offsiteAds ? (grossOrderValue * 0.15) : 0;
    const basePlatformFees = commissionFee + paymentFee + s.fixedFee + offsiteAdsFee;

    // Forward courier GST applies alongside platform fees in India
    const marketplaceFeeGst = basePlatformFees * (s.feeGstPct / 100);
    const shippingFeeGst = s.claimItc ? (s.shippingPaid * (s.feeGstPct / 100)) : 0;

    // Bank Settlement before product cost & product GST filing
    const totalDeductedFees = basePlatformFees + marketplaceFeeGst;
    const bankSettlement = grossOrderValue - totalDeductedFees - s.shippingPaid;

    // Product GST math (outward tax minus eligible ITC)
    let outwardGst = 0;
    let baseSalesExGst = grossOrderValue;
    if (s.productGstPct > 0) {
      if (s.inclusiveGst) {
        baseSalesExGst = grossOrderValue / (1 + s.productGstPct / 100);
        outwardGst = grossOrderValue - baseSalesExGst;
      } else {
        outwardGst = grossOrderValue * (s.productGstPct / 100);
      }
    }

    // Estimate COGS GST credit if seller buys with GST bill & claims ITC
    const estimatedCogsItc = (s.claimItc && s.productGstPct > 0)
      ? (s.cogs - s.cogs / (1 + s.productGstPct / 100))
      : 0;
    const feeItc = s.claimItc ? marketplaceFeeGst : 0;
    const netGstPayable = Math.max(0, outwardGst - estimatedCogsItc - feeItc);

    // Total cost stack before returns
    const preReturnTotalCost = s.cogs + s.packaging + s.shippingPaid + s.otherCost + totalDeductedFees + netGstPayable + s.adCost;
    const preReturnProfit = grossOrderValue - preReturnTotalCost;

    // Expected Return / RTO loss averaged across all shipped orders
    const expectedReturnBuffer = (s.returnPct / 100) * s.returnLoss;
    const expectedNetProfit = preReturnProfit - expectedReturnBuffer;
    const marginPct = grossOrderValue > 0 ? (expectedNetProfit / grossOrderValue) * 100 : 0;
    const roiPct = s.cogs > 0 ? (expectedNetProfit / s.cogs) * 100 : 0;

    // Breakeven ROAS = Revenue / Profit-before-Ads (if pre-ad profit > 0)
    const preAdProfit = expectedNetProfit + s.adCost;
    const breakevenRoas = (preAdProfit > 0 && grossOrderValue > 0) ? (grossOrderValue / preAdProfit) : null;

    return {
      grossOrderValue,
      commissionFee,
      paymentFee,
      offsiteAdsFee,
      fixedFee: s.fixedFee,
      basePlatformFees,
      marketplaceFeeGst,
      totalDeductedFees,
      bankSettlement,
      outwardGst,
      estimatedCogsItc,
      feeItc,
      netGstPayable,
      preReturnProfit,
      expectedReturnBuffer,
      expectedNetProfit,
      marginPct,
      roiPct,
      breakevenRoas,
      shippingFeeGst
    };
  }

  function fmt(val, curr) {
    const sym = CURRENCY_SYM[curr] || '₹';
    const abs = Math.abs(val);
    const digits = curr === 'INR' ? (abs >= 100 ? 0 : 2) : 2;
    const formatted = abs.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
    return (val < 0 ? '-' : '') + sym + formatted;
  }

  function applyPresetValues(p, switchPlatId) {
    if (switchPlatId) activePlatform = switchPlatId;
    $('mpCurrencySelect').value = p.currency;
    $('mpSellingPrice').value = p.sellingPrice;
    $('mpBuyerShipping').value = p.buyerShipping;
    $('mpCogs').value = p.cogs;
    $('mpPackaging').value = p.packaging;
    $('mpShippingPaid').value = p.shippingPaid;
    $('mpAdCost').value = p.adCost;
    $('mpCommissionPct').value = p.commissionPct;
    $('mpPaymentPct').value = p.paymentPct;
    $('mpFixedFee').value = p.fixedFee;
    $('mpProductGstPct').value = p.productGstPct;
    $('mpFeeGstPct').value = p.feeGstPct;
    $('mpReturnPct').value = p.returnPct;
    $('mpReturnLoss').value = p.returnLoss;
    $('mpOtherCost').value = p.otherCost;
    $('mpPriceInclusiveGst').checked = !!p.inclusiveGst;
    $('mpClaimItc').checked = !!p.claimItc;
    $('mpEtsyOffsiteAds').checked = !!p.offsiteAds;

    const meta = PLATFORM_PRESETS[activePlatform];
    if (meta && $('mpPlatformBadge')) $('mpPlatformBadge').textContent = meta.label;
    $('mpOffsiteAdsWrap').style.display = activePlatform === 'etsy' ? 'inline-flex' : 'none';

    document.querySelectorAll('.mp-platform-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.platform === activePlatform);
    });

    updateCurrencySymbols();
    renderAll();
  }

  function updateCurrencySymbols() {
    const sym = CURRENCY_SYM[$('mpCurrencySelect').value || 'INR'] || '₹';
    document.querySelectorAll('.mp-curr').forEach(el => { el.textContent = sym; });
  }

  function renderAll() {
    const s = readState();
    const res = computeEconomics(s);
    lastCalc = { state: s, result: res };
    const c = s.currency;

    // KPI Card Styling & Values
    const kpiCard = $('mpKpiCard');
    kpiCard.classList.remove('profit-good', 'profit-warn', 'profit-loss');
    if (res.expectedNetProfit < 0) kpiCard.classList.add('profit-loss');
    else if (res.marginPct < 12) kpiCard.classList.add('profit-warn');
    else kpiCard.classList.add('profit-good');

    $('outNetProfit').textContent = fmt(res.expectedNetProfit, c);
    $('outNetMargin').textContent = res.marginPct.toFixed(1) + '%';
    $('outPreReturnProfit').textContent = fmt(res.preReturnProfit, c);
    $('outRoi').textContent = res.roiPct.toFixed(0) + '%';
    $('outBreakevenRoas').textContent = res.breakevenRoas ? res.breakevenRoas.toFixed(2) + 'x' : 'Unprofitable';
    $('outBankSettlement').textContent = fmt(res.bankSettlement, c);
    $('outReturnBuffer').textContent = '-' + fmt(res.expectedReturnBuffer, c);
    $('outHundredProfit').textContent = fmt(res.expectedNetProfit * 100, c);

    const verdict = $('outStatusVerdict');
    if (res.expectedNetProfit < 0) {
      verdict.textContent = 'Loss Alert — Raise Price';
      verdict.style.color = '#ef4444';
    } else if (res.marginPct < 12) {
      verdict.textContent = 'Tight Margin (<12%)';
      verdict.style.color = '#d97706';
    } else {
      verdict.textContent = 'Healthy Margin';
      verdict.style.color = '#16a34a';
    }

    // Stacked Visual Bar
    const rev = Math.max(res.grossOrderValue, 1);
    const cogsPct = Math.max(0, Math.min(100, ((s.cogs + s.packaging + s.otherCost) / rev) * 100));
    const feesPct = Math.max(0, Math.min(100 - cogsPct, ((res.totalDeductedFees + s.shippingPaid) / rev) * 100));
    const riskTaxPct = Math.max(0, Math.min(100 - cogsPct - feesPct, ((res.netGstPayable + s.adCost + res.expectedReturnBuffer) / rev) * 100));
    const profPct = Math.max(0, 100 - cogsPct - feesPct - riskTaxPct);
    $('barCogs').style.width = cogsPct.toFixed(1) + '%';
    $('barFees').style.width = feesPct.toFixed(1) + '%';
    $('barRiskTax').style.width = riskTaxPct.toFixed(1) + '%';
    $('barProfit').style.width = profPct.toFixed(1) + '%';

    // Breakdown list
    const rows = [
      { label: 'Gross Customer Payment (Price + Shipping)', val: fmt(res.grossOrderValue, c), cls: '' },
      { label: 'Marketplace Commission / Referral + Fixed Fees', val: '-' + fmt(res.basePlatformFees, c), cls: '' },
      { label: `Tax / GST on Marketplace Fees (${s.feeGstPct}%)`, val: '-' + fmt(res.marketplaceFeeGst, c), cls: '' },
      { label: 'Forward Courier Shipping Cost', val: '-' + fmt(s.shippingPaid, c), cls: '' },
      { label: 'Estimated Bank Settlement Deposit', val: fmt(res.bankSettlement, c), cls: 'total' },
      { label: 'Product Cost (COGS) + Packaging + Misc', val: '-' + fmt(s.cogs + s.packaging + s.otherCost, c), cls: '' },
      { label: `Net Product Tax / GST After ITC (${s.claimItc ? 'ITC Claimed' : 'No ITC'})`, val: '-' + fmt(res.netGstPayable, c), cls: '' },
      { label: 'Ad Spend per Order', val: '-' + fmt(s.adCost, c), cls: '' },
      { label: `Expected Return / RTO Loss (${s.returnPct}% × ${fmt(s.returnLoss, c)})`, val: '-' + fmt(res.expectedReturnBuffer, c), cls: '' },
      { label: 'True Net Profit per Order', val: fmt(res.expectedNetProfit, c) + ` (${res.marginPct.toFixed(1)}%)`, cls: 'total' }
    ];
    $('mpBreakdownList').innerHTML = rows.map(r => `<div class="mp-bk-row ${r.cls}"><span>${r.label}</span><strong>${r.val}</strong></div>`).join('');

    renderComparisonTable(s);
  }

  function renderComparisonTable(baseState) {
    const fx = Math.max(1, parseFloat($('mpUsdInrRate').value) || 85);
    const toInrFactor = (curr) => curr === 'USD' ? fx : (curr === 'GBP' ? fx * 1.27 : (curr === 'EUR' ? fx * 1.08 : 1));
    const baseFactor = toInrFactor(baseState.currency);

    const rowsHtml = Object.entries(PLATFORM_PRESETS).map(([key, plat]) => {
      const targetFactor = toInrFactor(plat.currency);
      const scale = baseFactor / targetFactor;
      const simState = {
        sellingPrice: baseState.sellingPrice * scale,
        buyerShipping: baseState.buyerShipping * scale,
        cogs: baseState.cogs * scale,
        packaging: baseState.packaging * scale,
        shippingPaid: baseState.shippingPaid * scale,
        adCost: baseState.adCost * scale,
        commissionPct: plat.commissionPct,
        paymentPct: plat.paymentPct,
        fixedFee: plat.fixedFee,
        productGstPct: plat.currency === 'INR' ? Math.max(0, baseState.productGstPct || 5) : 0,
        feeGstPct: plat.feeGstPct,
        returnPct: plat.returnPct,
        returnLoss: plat.returnLoss,
        otherCost: baseState.otherCost * scale,
        inclusiveGst: plat.inclusiveGst,
        claimItc: plat.claimItc,
        offsiteAds: false,
        currency: plat.currency
      };
      const r = computeEconomics(simState);
      const profitColor = r.expectedNetProfit >= 0 ? '#16a34a' : '#ef4444';
      const activeTag = key === activePlatform ? ' <span style="font-size:11px;padding:2px 6px;border-radius:99px;background:#fef3c7;color:#b45309;">Active</span>' : '';
      return `
        <tr>
          <td><strong>${plat.label.split(' (')[0]}</strong>${activeTag}</td>
          <td>${fmt(r.grossOrderValue, plat.currency)}</td>
          <td>${fmt(r.basePlatformFees + r.marketplaceFeeGst, plat.currency)}</td>
          <td>${fmt(r.netGstPayable, plat.currency)}</td>
          <td style="font-weight:700;color:${profitColor};">${fmt(r.expectedNetProfit, plat.currency)}</td>
          <td style="font-weight:700;color:${profitColor};">${r.marginPct.toFixed(1)}%</td>
        </tr>
      `;
    }).join('');
    $('mpCompareBody').innerHTML = rowsHtml;
  }

  function solveTargetPrice() {
    const targetPct = Math.min(75, Math.max(1, parseFloat($('mpTargetMargin').value) || 20));
    const baseState = readState();
    let low = Math.max(1, baseState.cogs + baseState.packaging + baseState.shippingPaid);
    let high = low * 25 + 1000;

    for (let i = 0; i < 48; i++) {
      const mid = (low + high) / 2;
      const testState = { ...baseState, sellingPrice: mid };
      const res = computeEconomics(testState);
      if (res.marginPct < targetPct) low = mid;
      else high = mid;
    }

    const solved = baseState.currency === 'INR' ? Math.ceil(high) : Math.ceil(high * 100) / 100;
    lastSolvedPrice = solved;
    $('mpSolvedPriceOut').textContent = fmt(solved, baseState.currency);
    if (window.showToast) window.showToast(`Ideal Selling Price for ${targetPct}% net margin: ${fmt(solved, baseState.currency)}`, 'success');
  }

  function init() {
    if (!$('mpPlatformTabs')) return;

    document.querySelectorAll('.mp-platform-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.platform;
        if (PLATFORM_PRESETS[key]) applyPresetValues(PLATFORM_PRESETS[key], key);
      });
    });

    document.querySelectorAll('.mp-sample-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = SAMPLE_MAP[btn.dataset.sample];
        if (s) applyPresetValues(s, s.platform);
      });
    });

    document.querySelectorAll('.tool-workspace input, .tool-workspace select').forEach(el => {
      el.addEventListener('input', () => {
        if (el.id === 'mpCurrencySelect') updateCurrencySymbols();
        renderAll();
      });
      el.addEventListener('change', () => {
        if (el.id === 'mpCurrencySelect') updateCurrencySymbols();
        renderAll();
      });
    });

    $('btnSolvePrice').addEventListener('click', solveTargetPrice);
    $('btnApplySolvedPrice').addEventListener('click', () => {
      if (lastSolvedPrice === null) solveTargetPrice();
      $('mpSellingPrice').value = lastSolvedPrice;
      renderAll();
    });

    $('btnResetMp').addEventListener('click', () => {
      applyPresetValues(PLATFORM_PRESETS[activePlatform], activePlatform);
      if (window.showToast) window.showToast('Reset to default template values.', 'success');
    });

    $('btnCopySummary').addEventListener('click', async () => {
      if (!lastCalc) return;
      const { state: s, result: r } = lastCalc;
      const txt = [
        `Marketplace Profit Summary (${PLATFORM_PRESETS[activePlatform]?.label || activePlatform})`,
        `Selling Price: ${fmt(s.sellingPrice, s.currency)} | Shipping Charged: ${fmt(s.buyerShipping, s.currency)}`,
        `COGS + Pkg: ${fmt(s.cogs + s.packaging, s.currency)} | Courier Paid: ${fmt(s.shippingPaid, s.currency)}`,
        `Marketplace Fees + Fee GST: ${fmt(r.totalDeductedFees, s.currency)}`,
        `Estimated Settlement: ${fmt(r.bankSettlement, s.currency)}`,
        `Net Product Tax/GST: ${fmt(r.netGstPayable, s.currency)} | Return Risk/Order: ${fmt(r.expectedReturnBuffer, s.currency)}`,
        `Expected Net Profit: ${fmt(r.expectedNetProfit, s.currency)} (${r.marginPct.toFixed(1)}% margin, ${r.roiPct.toFixed(0)}% ROI)`,
        `Breakeven ROAS: ${r.breakevenRoas ? r.breakevenRoas.toFixed(2) + 'x' : 'N/A'}`
      ].join('\n');
      try {
        await navigator.clipboard.writeText(txt);
        if (window.showToast) window.showToast('Profit summary copied to clipboard!', 'success');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        if (window.showToast) window.showToast('Profit summary copied!', 'success');
      }
    });

    $('btnDownloadCsv').addEventListener('click', () => {
      if (!lastCalc) return;
      const { state: s, result: r } = lastCalc;
      const lines = [
        'Metric,Value',
        `Marketplace,"${PLATFORM_PRESETS[activePlatform]?.label || activePlatform}"`,
        `Currency,${s.currency}`,
        `Selling Price,${s.sellingPrice}`,
        `Buyer Shipping Charged,${s.buyerShipping}`,
        `Gross Order Value,${r.grossOrderValue.toFixed(2)}`,
        `COGS,${s.cogs}`,
        `Packaging,${s.packaging}`,
        `Forward Shipping Paid,${s.shippingPaid}`,
        `Commission + Payment + Fixed Fees,${r.basePlatformFees.toFixed(2)}`,
        `Fee GST,${r.marketplaceFeeGst.toFixed(2)}`,
        `Bank Settlement,${r.bankSettlement.toFixed(2)}`,
        `Net Product Tax Payable,${r.netGstPayable.toFixed(2)}`,
        `Expected Return Risk,${r.expectedReturnBuffer.toFixed(2)}`,
        `Net Profit per Order,${r.expectedNetProfit.toFixed(2)}`,
        `Net Margin %,${r.marginPct.toFixed(2)}%`,
        `Breakeven ROAS,${r.breakevenRoas ? r.breakevenRoas.toFixed(2) : 'N/A'}`
      ];
      const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `marketplace-profit-${activePlatform}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    });

    renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
