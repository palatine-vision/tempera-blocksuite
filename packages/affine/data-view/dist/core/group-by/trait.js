import { insertPositionToIndex, } from '@blocksuite/affine-shared/utils';
import { computed } from '@preact/signals-core';
import { createTraitKey } from '../traits/key.js';
import { computedLock } from '../utils/lock.js';
import { defaultGroupBy } from './default.js';
import { getGroupByService } from './matcher.js';
export class Group {
    constructor(key, value, groupInfo, manager) {
        this.key = key;
        this.value = value;
        this.groupInfo = groupInfo;
        this.manager = manager;
        this.rows = [];
        this.name$ = computed(() => {
            const type = this.property.dataType$.value;
            if (!type) {
                return '';
            }
            return this.groupInfo.config.groupName(type, this.value);
        });
    }
    get property() {
        return this.groupInfo.property;
    }
    get config() {
        return this.groupInfo.config;
    }
    get tType() {
        return this.groupInfo.tType;
    }
    get view() {
        return this.config.view;
    }
}
export class GroupTrait {
    get addGroup() {
        return this.property$.value?.meta$.value?.config.addGroup;
    }
    constructor(groupBy$, view, ops) {
        this.groupBy$ = groupBy$;
        this.view = view;
        this.ops = ops;
        this.groupInfo$ = computed(() => {
            const groupBy = this.groupBy$.value;
            if (!groupBy) {
                return;
            }
            const property = this.view.propertyGetOrCreate(groupBy.columnId);
            if (!property) {
                return;
            }
            const tType = property.dataType$.value;
            if (!tType) {
                return;
            }
            const groupByService = getGroupByService(this.view.manager.dataSource);
            const result = groupByService?.matcher.match(tType);
            if (!result) {
                return;
            }
            return {
                config: result,
                property,
                tType: tType,
            };
        });
        this.staticInfo$ = computed(() => {
            const groupInfo = this.groupInfo$.value;
            if (!groupInfo) {
                return;
            }
            const staticMap = Object.fromEntries(groupInfo.config
                .defaultKeys(groupInfo.tType)
                .map(({ key, value }) => [key, new Group(key, value, groupInfo, this)]));
            return {
                staticMap,
                groupInfo,
            };
        });
        this.groupDataMap$ = computed(() => {
            const staticInfo = this.staticInfo$.value;
            if (!staticInfo) {
                return;
            }
            const { staticMap, groupInfo } = staticInfo;
            const groupMap = {};
            Object.entries(staticMap).forEach(([key, group]) => {
                groupMap[key] = new Group(key, group.value, groupInfo, this);
            });
            this.view.rows$.value.forEach(row => {
                const value = this.view.cellGetOrCreate(row.rowId, groupInfo.property.id)
                    .jsonValue$.value;
                const keys = groupInfo.config.valuesGroup(value, groupInfo.tType);
                keys.forEach(({ key, value }) => {
                    if (!groupMap[key]) {
                        groupMap[key] = new Group(key, value, groupInfo, this);
                    }
                    groupMap[key].rows.push(row);
                });
            });
            return groupMap;
        });
        this.groupsDataList$ = computedLock(computed(() => {
            const groupMap = this.groupDataMap$.value;
            if (!groupMap) {
                return;
            }
            const sortedGroup = this.ops.sortGroup(Object.keys(groupMap));
            sortedGroup.forEach(key => {
                if (!groupMap[key])
                    return;
                groupMap[key].rows = this.ops.sortRow(key, groupMap[key].rows);
            });
            return sortedGroup
                .map(key => groupMap[key])
                .filter((v) => v != null);
        }), this.view.isLocked$);
        this.updateData = (data) => {
            const property = this.property$.value;
            if (!property) {
                return;
            }
            this.view.propertyGetOrCreate(property.id).dataUpdate(() => data);
        };
        this.property$ = computed(() => {
            const groupInfo = this.groupInfo$.value;
            if (!groupInfo) {
                return;
            }
            return groupInfo.property;
        });
    }
    addToGroup(rowId, key) {
        this.view.lockRows(false);
        const groupMap = this.groupDataMap$.value;
        const groupInfo = this.groupInfo$.value;
        if (!groupMap || !groupInfo) {
            return;
        }
        const addTo = groupInfo.config.addToGroup;
        if (addTo === false) {
            return;
        }
        const v = groupMap[key]?.value;
        if (v != null) {
            const newValue = addTo(v, this.view.cellGetOrCreate(rowId, groupInfo.property.id).jsonValue$.value);
            this.view
                .cellGetOrCreate(rowId, groupInfo.property.id)
                .valueSet(newValue);
        }
    }
    changeCardSort(groupKey, cardIds) {
        const groups = this.groupsDataList$.value;
        if (!groups) {
            return;
        }
        this.ops.changeRowSort(groups.map(v => v.key), groupKey, cardIds);
    }
    changeGroup(columnId) {
        if (columnId == null) {
            this.ops.groupBySet(undefined);
            return;
        }
        const column = this.view.propertyGetOrCreate(columnId);
        const propertyMeta = this.view.manager.dataSource.propertyMetaGet(column.type$.value);
        if (propertyMeta) {
            this.ops.groupBySet(defaultGroupBy(this.view.manager.dataSource, propertyMeta, column.id, column.data$.value));
        }
    }
    changeGroupSort(keys) {
        this.ops.changeGroupSort(keys);
    }
    defaultGroupProperty(key) {
        return {
            key,
            hide: false,
            manuallyCardSort: [],
        };
    }
    moveCardTo(rowId, fromGroupKey, toGroupKey, position) {
        this.view.lockRows(false);
        const groupMap = this.groupDataMap$.value;
        if (!groupMap) {
            return;
        }
        if (fromGroupKey !== toGroupKey) {
            const propertyId = this.property$.value?.id;
            if (!propertyId) {
                return;
            }
            const remove = this.groupInfo$.value?.config.removeFromGroup ?? (() => null);
            const group = fromGroupKey != null ? groupMap[fromGroupKey] : undefined;
            let newValue = null;
            if (group) {
                newValue = remove(group.value, this.view.cellGetOrCreate(rowId, propertyId).jsonValue$.value);
            }
            const addTo = this.groupInfo$.value?.config.addToGroup;
            if (addTo === false || addTo == null) {
                return;
            }
            newValue = addTo(groupMap[toGroupKey]?.value ?? null, newValue);
            this.view.cellGetOrCreate(rowId, propertyId).jsonValueSet(newValue);
        }
        const rows = groupMap[toGroupKey]?.rows
            .filter(row => row.rowId !== rowId)
            .map(row => row.rowId) ?? [];
        const index = insertPositionToIndex(position, rows, row => row);
        rows.splice(index, 0, rowId);
        this.changeCardSort(toGroupKey, rows);
    }
    moveGroupTo(groupKey, position) {
        this.view.lockRows(false);
        const groups = this.groupsDataList$.value;
        if (!groups) {
            return;
        }
        const keys = groups.map(v => v.key);
        keys.splice(keys.findIndex(key => key === groupKey), 1);
        const index = insertPositionToIndex(position, keys, key => key);
        keys.splice(index, 0, groupKey);
        this.changeGroupSort(keys);
    }
    removeFromGroup(rowId, key) {
        this.view.lockRows(false);
        const groupMap = this.groupDataMap$.value;
        if (!groupMap) {
            return;
        }
        const propertyId = this.property$.value?.id;
        if (!propertyId) {
            return;
        }
        const remove = this.groupInfo$.value?.config.removeFromGroup ?? (() => undefined);
        const newValue = remove(groupMap[key]?.value ?? null, this.view.cellGetOrCreate(rowId, propertyId).jsonValue$.value);
        this.view.cellGetOrCreate(rowId, propertyId).valueSet(newValue);
    }
    updateValue(rows, value) {
        this.view.lockRows(false);
        const propertyId = this.property$.value?.id;
        if (!propertyId) {
            return;
        }
        rows.forEach(rowId => {
            this.view.cellGetOrCreate(rowId, propertyId).jsonValueSet(value);
        });
    }
}
export const groupTraitKey = createTraitKey('group');
export const sortByManually = (arr, getId, ids) => {
    const map = new Map(arr.map(v => [getId(v), v]));
    const result = [];
    for (const id of ids) {
        const value = map.get(id);
        if (value) {
            map.delete(id);
            result.push(value);
        }
    }
    result.push(...map.values());
    return result;
};
//# sourceMappingURL=trait.js.map