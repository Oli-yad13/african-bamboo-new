import React from 'react';

/**
 * Three tall, bold white cylindrical bamboo stems using a silky botanical
 * power curve (t^3.1) — rising straight for their lower half, then gradually
 * curving outward left / straight / right.
 */
export function HeroBambooBurst({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 1000 520"
      fill="none"
      aria-hidden="true"
      style={{ width: '100%', height: 'auto', display: 'block', pointerEvents: 'none', ...style }}
    >
      <defs>
        <linearGradient id="abCylGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.92)" />
          <stop offset="32%" stopColor="rgba(255,255,255,0.48)" />
          <stop offset="68%" stopColor="rgba(250,248,241,0.16)" />
          <stop offset="100%" stopColor="rgba(250,248,241,0.42)" />
        </linearGradient>
      </defs>
      
      <g className="ab-stem-base ab-base-left" style={{ transformOrigin: '458px 520px' }}>
        <path d="M 472 520 L 471.4 513.1 L 470.9 506.1 L 470.6 499.2 L 470.6 492.2 L 470.8 485.3 L 471.1 478.3 L 444.6 478.6 L 445 485.5 L 445.3 492.4 L 445.4 499.3 L 445.1 506.2 L 444.6 513.1 L 444 520 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 463.9 520 L 463.6 513.1 L 463.4 506.1 L 463.3 499.2 L 463.3 492.3 L 463.3 485.3 L 463.4 478.4" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 473.3 475.6 Q 457.8 473.3 442.4 476" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 473.3 478.2 Q 457.9 479.6 442.4 478.6" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <path d="M 471 473 L 470.3 466.4 L 469.7 459.9 L 469.3 453.4 L 469.1 446.8 L 469.1 440.3 L 469.2 433.7 L 444.2 434.8 L 444.9 441.2 L 445.3 447.6 L 445.6 454 L 445.5 460.4 L 445.1 466.9 L 444.6 473.3 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 463.3 473.1 L 463 466.6 L 462.7 460.1 L 462.4 453.6 L 462.2 447.1 L 462.1 440.5 L 461.9 434" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 471.1 430.9 Q 456.4 429.1 442 432.3" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 471.2 433.5 Q 456.8 435.4 442.2 434.9" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <path d="M 468.8 428.3 L 467.9 421.7 L 467 415.2 L 466.3 408.6 L 465.7 402 L 465.3 395.4 L 464.9 388.7 L 441.6 391.4 L 442.7 397.7 L 443.5 404 L 444 410.4 L 444.3 416.8 L 444.3 423.2 L 444.1 429.6 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 461.6 428.7 L 461 422.2 L 460.4 415.6 L 459.8 409.1 L 459.3 402.6 L 458.7 396.1 L 458.2 389.5" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 466.5 385.8 Q 452.7 384.9 439.4 389" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 466.8 388.4 Q 453.4 391.2 439.7 391.6" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <path d="M 464.2 383.3 L 462.8 376.8 L 461.4 370.2 L 460.2 363.6 L 459.1 357 L 458 350.3 L 457 343.6 L 435.6 348.1 L 437.2 354.3 L 438.5 360.6 L 439.6 367 L 440.4 373.3 L 440.9 379.7 L 441.1 386.2 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 457.5 384.2 L 456.4 377.6 L 455.3 371.1 L 454.2 364.6 L 453.1 358.1 L 452 351.5 L 450.8 344.9" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 458.2 340.5 Q 445.2 340.8 433.3 345.9" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 458.7 343.1 Q 446.5 346.9 433.8 348.4" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <g className="ab-stem-waist ab-waist-left" style={{ transformOrigin: '445.7px 343.2px' }}>
          <path d="M 455.7 338.2 L 453.7 331.7 L 451.7 325.1 L 449.7 318.5 L 447.8 311.9 L 445.9 305.2 L 444 298.4 L 424.8 304.9 L 427.1 311.1 L 429.2 317.4 L 431 323.7 L 432.5 330 L 433.6 336.5 L 434.6 342.9 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 449.6 339.6 L 447.9 333.1 L 446.1 326.5 L 444.3 320 L 442.4 313.5 L 440.5 306.9 L 438.4 300.3" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 444.7 295.2 Q 432.7 296.6 422.3 302.8" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 445.5 297.6 Q 434.7 302.6 423.2 305.3" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 424 302.3 Q 403.3 285.2 382.6 282.1" stroke="rgba(250,248,241,0.9)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 382.6 282.1 C 366.4 277.4 340.9 289.4 324.6 300.1 C 340.9 294.2 366.4 290.3 382.6 282.1 Z" fill="rgba(250,248,241,0.94)" />
          <path d="M 382.6 282.1 C 374.9 273.6 356.9 273.8 345.5 276.4 C 355.1 277.1 370.2 282.4 382.6 282.1 Z" fill="rgba(250,248,241,0.78)" />
          <path d="M 442.1 293 L 439.2 286.5 L 436.3 280 L 433.4 273.4 L 430.5 266.8 L 427.6 260.1 L 424.6 253.3 L 407.8 261.6 L 411.1 267.8 L 414.1 274.1 L 416.8 280.4 L 419.2 286.8 L 421.3 293.2 L 423.1 299.7 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 436.6 294.9 L 434 288.5 L 431.3 282 L 428.6 275.4 L 425.7 268.9 L 422.8 262.3 L 419.7 255.7" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 424.6 249.9 Q 413.8 252.6 405.2 259.7" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 425.8 252.2 Q 416.6 258.2 406.3 262" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 421.8 247.9 L 417.9 241.5 L 413.9 235 L 409.9 228.5 L 405.8 221.9 L 401.7 215.2 L 397.4 208.4 L 383.2 218.1 L 387.7 224.3 L 391.8 230.6 L 395.7 236.9 L 399.2 243.4 L 402.4 249.9 L 405.3 256.4 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 417 250.4 L 413.4 243.9 L 409.6 237.4 L 405.7 230.9 L 401.7 224.4 L 397.6 217.8 L 393.3 211.2" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 396.7 204.9 Q 387.1 208.5 380.3 216.3" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 398.2 207 Q 390.7 213.7 381.8 218.4" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 395.5 205.7 Q 414 191.2 432.6 190.7" stroke="rgba(250,248,241,0.9)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 432.6 190.7 C 448.1 196.8 469.9 194.8 483.8 196.7 C 469.1 190.5 446 185.2 432.6 190.7 Z" fill="rgba(250,248,241,0.94)" />
          <path d="M 432.6 190.7 C 440.8 200.9 457.7 208.5 468.3 215.7 C 458.8 205.2 444 192.2 432.6 190.7 Z" fill="rgba(250,248,241,0.76)" />
          <path d="M 393.6 203 L 388.4 196.7 L 383.1 190.3 L 377.8 183.8 L 372.4 177.2 L 366.8 170.5 L 361.1 163.8 L 349.5 174.3 L 355.3 180.5 L 360.8 186.8 L 366 193.2 L 370.9 199.7 L 375.5 206.3 L 379.7 212.9 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 389.5 205.9 L 384.7 199.5 L 379.6 193 L 374.4 186.5 L 369 180 L 363.5 173.4 L 357.7 166.8" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 359.5 160.2 Q 351.2 164.6 346.2 172.6" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 361.3 162.2 Q 355.4 169.2 347.9 174.5" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 356 158.5 L 349.4 152.2 L 342.7 145.8 L 335.8 139.4 L 328.8 132.8 L 321.6 126.2 L 314.2 119.5 L 305 130.2 L 312.5 136.5 L 319.6 142.8 L 326.4 149.2 L 332.9 155.8 L 339 162.4 L 344.8 169 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 352.8 161.5 L 346.4 155.1 L 339.8 148.7 L 333.1 142.2 L 326.1 135.7 L 319 129.2 L 311.5 122.6" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 311.8 116 Q 304.6 120.6 301.2 128.4" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 313.8 117.6 Q 309.4 124.7 303.2 130.1" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 302 127.5 Q 285.9 110.5 269.8 107.4" stroke="rgba(250,248,241,0.9)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 269.8 107.4 C 254.8 106 234.1 120.3 220.9 131.8 C 235 124.5 257.1 117.1 269.8 107.4 Z" fill="rgba(250,248,241,0.94)" />
          <path d="M 269.8 107.4 C 261.7 101.1 245.7 103.7 235.5 107.3 C 244.7 106.9 259 109.5 269.8 107.4 Z" fill="rgba(250,248,241,0.8)" />
          <path d="M 307.8 114.2 L 299 107.5 L 290 100.8 L 280.8 93.9 L 271.3 87 L 261.5 79.9 L 251.5 72.9 L 244.5 83.1 L 254.5 89.9 L 264.2 96.7 L 273.5 103.6 L 282.3 110.6 L 290.8 117.7 L 298.9 124.9 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 305.2 117.3 L 296.6 110.5 L 287.8 103.6 L 278.6 96.7 L 269.2 89.8 L 259.5 82.8 L 249.5 75.8" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 248 78 C 230.7 71.8 202.2 83 184.2 93.5 C 201.9 88.1 229.7 85.6 248 78 Z" fill="rgba(250,248,241,0.96)" />
          <path d="M 248 78 C 232.1 80.3 213.3 98.9 201.3 112.8 C 215.2 102.7 237.1 90.5 248 78 Z" fill="rgba(250,248,241,0.86)" />
          <path d="M 248 78 C 237 66.8 212.9 65.8 197.7 67.5 C 210.8 69.9 231.5 78 248 78 Z" fill="rgba(250,248,241,0.92)" />
          <path d="M 248 78 C 247 66.1 234.6 55.2 227 49.6 C 231.4 57.1 238.3 71.1 248 78 Z" fill="rgba(250,248,241,0.8)" />
        </g>
      </g>
      
      <g className="ab-stem-base ab-base-right" style={{ transformOrigin: '542px 520px' }}>
        <path d="M 556 520 L 555.4 513.1 L 554.9 506.2 L 554.6 499.3 L 554.7 492.4 L 555 485.5 L 555.4 478.6 L 528.9 478.3 L 529.2 485.3 L 529.4 492.2 L 529.4 499.2 L 529.1 506.1 L 528.6 513.1 L 528 520 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 547.9 520 L 547.6 513.1 L 547.4 506.2 L 547.3 499.2 L 547.3 492.3 L 547.5 485.4 L 547.7 478.5" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 557.6 476 Q 542.2 473.3 526.7 475.6" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 557.6 478.6 Q 542.1 479.6 526.7 478.2" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <path d="M 555.4 473.3 L 554.9 466.9 L 554.5 460.4 L 554.4 454 L 554.7 447.6 L 555.1 441.2 L 555.8 434.8 L 530.8 433.7 L 530.9 440.3 L 530.9 446.8 L 530.7 453.4 L 530.3 459.9 L 529.7 466.4 L 529 473 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 547.7 473.2 L 547.6 466.8 L 547.5 460.3 L 547.6 453.8 L 547.8 447.4 L 548.1 440.9 L 548.5 434.5" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 558 432.3 Q 543.6 429.1 528.9 430.9" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 557.8 434.9 Q 543.2 435.4 528.8 433.5" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <path d="M 555.9 429.6 L 555.7 423.2 L 555.7 416.8 L 556 410.4 L 556.5 404 L 557.3 397.7 L 558.4 391.4 L 535.1 388.7 L 534.7 395.4 L 534.3 402 L 533.7 408.6 L 533 415.2 L 532.1 421.7 L 531.2 428.3 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 548.8 429.2 L 548.9 422.8 L 549.1 416.3 L 549.5 409.9 L 550.1 403.4 L 550.8 397 L 551.6 390.6" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 560.6 389 Q 547.3 384.9 533.5 385.8" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 560.3 391.6 Q 546.6 391.2 533.2 388.4" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <path d="M 558.9 386.2 L 559.1 379.7 L 559.6 373.3 L 560.4 367 L 561.5 360.6 L 562.8 354.3 L 564.4 348.1 L 543 343.6 L 542 350.3 L 540.9 357 L 539.8 363.6 L 538.6 370.2 L 537.2 376.8 L 535.8 383.3 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 552.2 385.3 L 552.8 378.9 L 553.5 372.4 L 554.4 366 L 555.5 359.6 L 556.8 353.2 L 558.2 346.8" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 566.7 345.9 Q 554.8 340.8 541.8 340.5" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 566.2 348.4 Q 553.5 346.9 541.3 343.1" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <g className="ab-stem-waist ab-waist-right" style={{ transformOrigin: '554.3px 343.2px' }}>
          <path d="M 565.4 342.9 L 566.4 336.5 L 567.5 330 L 569 323.7 L 570.8 317.4 L 572.9 311.1 L 575.2 304.9 L 556 298.4 L 554.1 305.2 L 552.2 311.9 L 550.3 318.5 L 548.3 325.1 L 546.3 331.7 L 544.3 338.2 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 559.3 341.5 L 560.6 335.1 L 562 328.6 L 563.6 322.2 L 565.4 315.8 L 567.4 309.4 L 569.6 303" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 577.7 302.8 Q 567.3 296.6 555.3 295.2" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 576.8 305.3 Q 565.3 302.6 554.5 297.6" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 576 302.3 Q 596.7 285.2 617.4 282.1" stroke="rgba(250,248,241,0.9)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 617.4 282.1 C 633.4 292.4 659 296.1 675.4 302.1 C 659.2 291.3 633.8 279.6 617.4 282.1 Z" fill="rgba(250,248,241,0.94)" />
          <path d="M 617.4 282.1 C 630.4 283.5 645 277.4 654.5 276.4 C 643.3 274.1 625.7 274.7 617.4 282.1 Z" fill="rgba(250,248,241,0.78)" />
          <path d="M 576.9 299.7 L 578.7 293.2 L 580.8 286.8 L 583.2 280.4 L 585.9 274.1 L 588.9 267.8 L 592.2 261.6 L 575.4 253.3 L 572.4 260.1 L 569.5 266.8 L 566.6 273.4 L 563.7 280 L 560.8 286.5 L 557.9 293 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 571.4 297.8 L 573.5 291.3 L 575.9 284.8 L 578.4 278.4 L 581.2 271.9 L 584.1 265.6 L 587.3 259.2" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 594.8 259.7 Q 586.2 252.6 575.4 249.9" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 593.7 262 Q 583.4 258.2 574.2 252.2" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 594.7 256.4 L 597.6 249.9 L 600.8 243.4 L 604.3 236.9 L 608.2 230.6 L 612.3 224.3 L 616.8 218.1 L 602.6 208.4 L 598.3 215.2 L 594.2 221.9 L 590.1 228.5 L 586.1 235 L 582.1 241.5 L 578.2 247.9 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 589.9 253.9 L 593.1 247.4 L 596.6 240.9 L 600.2 234.5 L 604.1 228.1 L 608.3 221.7 L 612.7 215.3" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 619.7 216.3 Q 612.9 208.5 603.3 204.9" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 618.2 218.4 Q 609.3 213.7 601.8 207" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 604.5 205.7 Q 586 191.2 567.4 190.7" stroke="rgba(250,248,241,0.9)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 567.4 190.7 C 554.2 183.8 531 190.1 516.2 196.7 C 530.2 194.4 552.2 195.4 567.4 190.7 Z" fill="rgba(250,248,241,0.94)" />
          <path d="M 567.4 190.7 C 555.6 191.2 541.1 204.9 531.7 215.7 C 542.2 208.2 558.8 199.9 567.4 190.7 Z" fill="rgba(250,248,241,0.76)" />
          <path d="M 620.3 212.9 L 624.5 206.3 L 629.1 199.7 L 634 193.2 L 639.2 186.8 L 644.7 180.5 L 650.5 174.3 L 638.9 163.8 L 633.2 170.5 L 627.6 177.2 L 622.2 183.8 L 616.9 190.3 L 611.6 196.7 L 606.4 203 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 616.3 210 L 620.8 203.5 L 625.5 197 L 630.5 190.5 L 635.8 184 L 641.4 177.6 L 647.2 171.3" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 653.8 172.6 Q 648.8 164.6 640.5 160.2" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 652.1 174.5 Q 644.6 169.2 638.7 162.2" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 655.2 169 L 661 162.4 L 667.1 155.8 L 673.6 149.2 L 680.4 142.8 L 687.5 136.5 L 695 130.2 L 685.8 119.5 L 678.4 126.2 L 671.2 132.8 L 664.2 139.4 L 657.3 145.8 L 650.6 152.2 L 644 158.5 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 652 166 L 658 159.4 L 664.3 152.9 L 670.9 146.4 L 677.7 139.9 L 684.9 133.5 L 692.3 127.1" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 698.8 128.4 Q 695.4 120.6 688.2 116" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 696.8 130.1 Q 690.6 124.7 686.2 117.6" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 698 127.5 Q 714.1 110.5 730.2 107.4" stroke="rgba(250,248,241,0.9)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 730.2 107.4 C 744.8 114.3 766.3 113.6 779.9 116.2 C 765.8 109.4 743.6 102.9 730.2 107.4 Z" fill="rgba(250,248,241,0.94)" />
          <path d="M 730.2 107.4 C 737.1 117.8 752.7 126.4 762.6 134.2 C 754.2 123.5 741 109.8 730.2 107.4 Z" fill="rgba(250,248,241,0.8)" />
          <path d="M 701.1 124.9 L 709.2 117.7 L 717.7 110.6 L 726.5 103.6 L 735.8 96.7 L 745.5 89.9 L 755.5 83.1 L 748.5 72.9 L 738.5 79.9 L 728.7 87 L 719.2 93.9 L 710 100.8 L 701 107.5 L 692.2 114.2 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 698.5 121.8 L 706.8 114.8 L 715.4 107.8 L 724.4 100.8 L 733.8 93.9 L 743.4 87 L 753.5 80.2" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 752 78 C 770.4 87.3 798.2 88.6 815.8 93.5 C 797.8 83.5 769.5 73.5 752 78 Z" fill="rgba(250,248,241,0.96)" />
          <path d="M 752 78 C 761.9 92.2 784 104.2 797.9 114.4 C 786 100.5 767.2 82.1 752 78 Z" fill="rgba(250,248,241,0.86)" />
          <path d="M 752 78 C 769.1 78.8 788.8 69 801.4 65.7 C 786.6 64.9 763.3 67.8 752 78 Z" fill="rgba(250,248,241,0.92)" />
          <path d="M 752 78 C 762.7 71.7 768.9 57.2 773 49.6 C 765.7 55.4 754.1 66.8 752 78 Z" fill="rgba(250,248,241,0.8)" />
        </g>
      </g>
      
      <g className="ab-stem-base ab-base-center" style={{ transformOrigin: '500px 520px' }}>
        <path d="M 516 520 L 515.3 513.2 L 514.7 506.5 L 514.4 499.7 L 514.5 492.9 L 514.8 486.2 L 515.2 479.4 L 484.8 479.4 L 485.2 486.2 L 485.5 492.9 L 485.6 499.7 L 485.3 506.5 L 484.7 513.2 L 484 520 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 506.7 520 L 506.4 513.2 L 506.2 506.5 L 506.1 499.7 L 506.1 492.9 L 506.2 486.2 L 506.4 479.4" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 517.7 476.5 Q 500 474 482.3 476.5" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 517.7 479.1 Q 500 480.3 482.3 479.1" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <path d="M 515.1 473.7 L 514.4 467.4 L 513.9 461.1 L 513.6 454.8 L 513.7 448.5 L 514 442.2 L 514.4 436 L 485.6 436 L 486 442.2 L 486.3 448.5 L 486.4 454.8 L 486.1 461.1 L 485.6 467.4 L 484.9 473.7 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 506.3 473.7 L 506.1 467.4 L 505.8 461.1 L 505.7 454.8 L 505.7 448.5 L 505.9 442.2 L 506 436" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 516.8 433.1 Q 500 430.6 483.2 433.1" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 516.8 435.7 Q 500 436.9 483.2 435.7" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <path d="M 514.3 430.2 L 513.6 423.9 L 513.1 417.7 L 512.9 411.4 L 512.9 405.1 L 513.2 398.8 L 513.5 392.5 L 486.5 392.5 L 486.8 398.8 L 487.1 405.1 L 487.1 411.4 L 486.9 417.7 L 486.4 423.9 L 485.7 430.2 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 506 430.2 L 505.7 423.9 L 505.5 417.7 L 505.4 411.4 L 505.4 405.1 L 505.5 398.8 L 505.7 392.5" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 515.8 389.6 Q 500 387.1 484.2 389.6" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 515.8 392.2 Q 500 393.4 484.2 392.2" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <path d="M 513.4 386.8 L 512.8 380.5 L 512.3 374.2 L 512.1 367.9 L 512.1 361.6 L 512.3 355.3 L 512.7 349 L 487.3 349 L 487.7 355.3 L 487.9 361.6 L 487.9 367.9 L 487.7 374.2 L 487.2 380.5 L 486.6 386.8 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 505.6 386.8 L 505.4 380.5 L 505.2 374.2 L 505.1 367.9 L 505.1 361.6 L 505.2 355.3 L 505.3 349" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 514.8 346.2 Q 500 343.7 485.2 346.2" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 514.8 348.8 Q 500 350 485.2 348.8" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <path d="M 512.6 343.3 L 512 337 L 511.6 330.7 L 511.3 324.5 L 511.3 318.2 L 511.5 311.9 L 511.9 305.6 L 488.1 305.6 L 488.5 311.9 L 488.7 318.2 L 488.7 324.5 L 488.4 330.7 L 488 337 L 487.4 343.3 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M 505.3 343.3 L 505 337 L 504.9 330.7 L 504.8 324.5 L 504.8 318.2 L 504.8 311.9 L 505 305.6" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
        <path d="M 513.8 302.7 Q 500 300.2 486.2 302.7" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        <path d="M 513.8 305.3 Q 500 306.5 486.2 305.3" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
        <path d="M 488.2 302.7 Q 470 285.2 451.8 281.7" stroke="rgba(250,248,241,0.9)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M 451.8 281.7 C 436.5 277.7 412.9 289.4 397.8 299.6 C 413 293.9 436.9 289.8 451.8 281.7 Z" fill="rgba(250,248,241,0.94)" />
        <path d="M 451.8 281.7 C 444.9 273.8 428.5 273.8 418.3 275.9 C 426.9 276.9 440.5 282 451.8 281.7 Z" fill="rgba(250,248,241,0.78)" />
        <g className="ab-stem-waist ab-waist-center" style={{ transformOrigin: '500px 302.7px' }}>
          <path d="M 511.8 299.9 L 511.2 293.6 L 510.8 287.3 L 510.5 281 L 510.5 274.7 L 510.7 268.4 L 511 262.1 L 489 262.1 L 489.3 268.4 L 489.5 274.7 L 489.5 281 L 489.2 287.3 L 488.8 293.6 L 488.2 299.9 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 504.9 299.9 L 504.7 293.6 L 504.5 287.3 L 504.4 281 L 504.4 274.7 L 504.5 268.4 L 504.6 262.1" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 512.8 259.3 Q 500 256.8 487.2 259.3" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 512.8 261.9 Q 500 263.1 487.2 261.9" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 511 259.3 Q 532.2 241 553.4 236.7" stroke="rgba(250,248,241,0.9)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 553.4 236.7 C 570.4 243.8 595.1 242.3 610.8 244.7 C 594.4 237.6 568.7 231.2 553.4 236.7 Z" fill="rgba(250,248,241,0.94)" />
          <path d="M 553.4 236.7 C 561.8 248.5 580.2 258 591.7 266.8 C 581.7 254.7 565.9 239.4 553.4 236.7 Z" fill="rgba(250,248,241,0.8)" />
          <path d="M 510.9 256.4 L 510.4 250.1 L 510 243.8 L 509.8 237.5 L 509.8 231.3 L 509.9 225 L 510.2 218.7 L 489.8 218.7 L 490.1 225 L 490.2 231.3 L 490.2 237.5 L 490 243.8 L 489.6 250.1 L 489.1 256.4 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 504.6 256.4 L 504.4 250.1 L 504.2 243.8 L 504.1 237.5 L 504.1 231.3 L 504.2 225 L 504.3 218.7" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 511.9 215.8 Q 500 213.3 488.1 215.8" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 511.9 218.4 Q 500 219.6 488.1 218.4" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 510.1 213 L 509.6 206.7 L 509.2 200.4 L 509 194.1 L 509 187.8 L 509.1 181.5 L 509.4 175.2 L 490.6 175.2 L 490.9 181.5 L 491 187.8 L 491 194.1 L 490.8 200.4 L 490.4 206.7 L 489.9 213 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 504.2 213 L 504 206.7 L 503.9 200.4 L 503.8 194.1 L 503.8 187.8 L 503.8 181.5 L 503.9 175.2" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 510.9 172.4 Q 500 169.9 489.1 172.4" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 510.9 175 Q 500 176.2 489.1 175" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 490.7 172.4 Q 473.3 153.6 455.9 148.9" stroke="rgba(250,248,241,0.9)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 455.9 148.9 C 440.1 148 419 163.3 405.4 175.5 C 420 167.6 443 159.4 455.9 148.9 Z" fill="rgba(250,248,241,0.94)" />
          <path d="M 455.9 148.9 C 447.6 142.6 431.5 146 421.3 150 C 430.5 149.3 445.1 151.5 455.9 148.9 Z" fill="rgba(250,248,241,0.8)" />
          <path d="M 509.3 169.5 L 508.8 163.2 L 508.4 156.9 L 508.2 150.6 L 508.2 144.3 L 508.3 138.1 L 508.5 131.8 L 491.5 131.8 L 491.7 138.1 L 491.8 144.3 L 491.8 150.6 L 491.6 156.9 L 491.2 163.2 L 490.7 169.5 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 503.9 169.5 L 503.7 163.2 L 503.5 156.9 L 503.5 150.6 L 503.4 144.3 L 503.5 138.1 L 503.6 131.8" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 509.9 128.9 Q 500 126.4 490.1 128.9" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 509.9 131.5 Q 500 132.7 490.1 131.5" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 508.4 126 L 508 119.8 L 507.6 113.5 L 507.5 107.2 L 507.4 100.9 L 507.5 94.6 L 507.7 88.3 L 492.3 88.3 L 492.5 94.6 L 492.6 100.9 L 492.5 107.2 L 492.4 113.5 L 492 119.8 L 491.6 126 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 503.5 126 L 503.4 119.8 L 503.2 113.5 L 503.1 107.2 L 503.1 100.9 L 503.2 94.6 L 503.2 88.3" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 508.9 85.5 Q 500 83 491.1 85.5" stroke="rgba(255,255,255,0.98)" strokeWidth="2.3" strokeLinecap="round" fill="none" />
          <path d="M 508.9 88.1 Q 500 89.3 491.1 88.1" stroke="rgba(250,248,241,0.58)" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          <path d="M 507.6 85.5 Q 525.5 72 543.3 72.5" stroke="rgba(250,248,241,0.9)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M 543.3 72.5 C 557.9 76.9 577.4 72.9 589.9 72.8 C 576.4 68.9 555.2 66.2 543.3 72.5 Z" fill="rgba(250,248,241,0.94)" />
          <path d="M 543.3 72.5 C 550.9 81.4 566.1 87.2 575.7 93 C 567.1 84.2 553.6 73.2 543.3 72.5 Z" fill="rgba(250,248,241,0.76)" />
          <path d="M 507.6 82.6 L 507.2 75.8 L 506.8 69.1 L 506.7 62.3 L 506.6 55.5 L 506.7 48.8 L 506.8 42 L 493.2 42 L 493.3 48.8 L 493.4 55.5 L 493.3 62.3 L 493.2 69.1 L 492.8 75.8 L 492.4 82.6 Z" fill="url(#abCylGrad)" stroke="rgba(250,248,241,0.94)" strokeWidth="1.35" strokeLinejoin="round" />
          <path d="M 503.2 82.6 L 503 75.8 L 502.9 69.1 L 502.8 62.3 L 502.8 55.5 L 502.8 48.8 L 502.9 42" stroke="rgba(255,255,255,0.62)" strokeWidth="1.25" strokeLinecap="round" fill="none" />
          <path d="M 500 42 C 492.3 27.1 469.6 17.8 455.4 13.9 C 466.5 21.3 483.8 36.6 500 42 Z" fill="rgba(250,248,241,0.96)" />
          <path d="M 500 42 C 503.7 22.6 492.6 -3.2 485.9 -18.5 C 487.5 -2.1 490.1 25.5 500 42 Z" fill="rgba(250,248,241,0.96)" />
          <path d="M 500 42 C 513.8 31.7 521.3 10.9 526.3 0.1 C 517 8.8 502.3 26.1 500 42 Z" fill="rgba(250,248,241,0.96)" />
          <path d="M 500 42 C 514.7 44 532.5 37.6 543.9 36.5 C 530.8 34 510.4 34.2 500 42 Z" fill="rgba(250,248,241,0.86)" />
          <path d="M 500 42 C 488.3 35.9 467.7 41.3 454.7 47 C 467.1 45.1 486.5 46 500 42 Z" fill="rgba(250,248,241,0.84)" />
        </g>
      </g>
    </svg>
  );
}
