<script setup>
import { forrester } from '../data/ikea.js'

const goals = ['Ideas', 'Deals', 'Buying']

function total(col) {
  let sum = 0
  for (const row of forrester) {
    sum += row.s[col]
  }
  return sum
}

function scoreClass(n) {
  if (n === 2) return 'score-strong'
  if (n === 1) return 'score-pass'
  if (n === -1) return 'score-fail'
  return 'score-bad'
}

function label(n) {
  if (n > 0) return '+' + n
  return String(n)
}
</script>

<template>
  <div class="scorecard">
    <div class="table-scroll">
      <table class="score-table">
        <caption class="sr-only">Forrester scorecard results for IKEA, scored -2 to +2 for each user goal</caption>
        <thead>
          <tr>
            <th scope="col" class="col-q">Question</th>
            <th v-for="g in goals" :key="g" scope="col" class="col-goal">{{ g }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in forrester" :key="row.q">
            <th scope="row" class="row-q">{{ row.q }}</th>
            <td v-for="(n, i) in row.s" :key="i" class="cell">
              <span class="score" :class="scoreClass(n)">{{ label(n) }}</span>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" class="row-q">Total (out of 16)</th>
            <td v-for="(g, i) in goals" :key="g" class="cell cell-total">{{ total(i) }}</td>
          </tr>
        </tfoot>
      </table>
    </div>
    <p class="score-key">
      <span class="key-item"><span class="score score-strong">+2</span> Best practice</span>
      <span class="key-item"><span class="score score-pass">+1</span> No problems</span>
      <span class="key-item"><span class="score score-fail">-1</span> Problem found</span>
    </p>
  </div>
</template>

<style scoped>
.scorecard {
  margin: 28px 0;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 8px 8px 14px;
}

.table-scroll {
  overflow-x: auto;
}

.score-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 460px;
}

.col-q,
.col-goal {
  font-family: var(--display);
  font-size: 0.95rem;
  text-align: left;
  padding: 12px 10px;
  border-bottom: 2px solid var(--ink);
}

.col-goal {
  text-align: center;
  width: 80px;
}

.row-q {
  font-weight: 400;
  text-align: left;
  padding: 10px;
  border-bottom: 1px solid var(--mist);
  line-height: 1.35;
}

.cell {
  text-align: center;
  padding: 8px;
  border-bottom: 1px solid var(--mist);
}

.cell-total {
  font-family: var(--display);
  font-weight: 700;
  font-size: 1.3rem;
}

tfoot .row-q {
  font-weight: 700;
  border-bottom: 0;
}

tfoot .cell {
  border-bottom: 0;
}

.score {
  display: inline-block;
  min-width: 42px;
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  font-weight: 700;
  font-size: 0.95rem;
}

.score-strong {
  background: var(--ink);
  color: var(--white);
}

.score-pass {
  background: var(--mist);
  color: var(--ink);
}

.score-fail {
  background: var(--note-pink);
  color: var(--ink);
}

.score-bad {
  background: #e05d7f;
  color: var(--white);
}

.score-key {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin: 12px 10px 0;
  font-size: 0.88rem;
  color: var(--slate);
}

.key-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.key-item .score {
  min-width: 34px;
  font-size: 0.8rem;
  text-align: center;
}
</style>
