import React, { useState } from "react";
import { useProjectTasks } from "@/lib/hooks/useTaskProject";
import { useAppSelector } from "@/store";
import {
  canAddTasks,
  canBulkUpdateTasks,
  canDeleteTasks,
  canEditTasks,
} from "@/lib/permissions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AddTaskDialog } from "./add-task-dialog";
import { EditTaskDialog } from "./edit-task-dialog";
import { BulkUpdateDialog } from "./bulk-update-dialog";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const TasksTable = ({ id }: { id: string }) => {
  const {
    data: tasks,
    isLoading: isTasksLoading,
    isError: isTasksError,
    error: tasksError,
    refetch,
  } = useProjectTasks(id);

  const user = useAppSelector((state) => state.auth.user);
  const userRole = user?.role;

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all");
  const [selectedTaskIds, setSelectedTaskIds] = useState<string[]>([]);

  // Get unique assignees for filter dropdown
  const uniqueAssignees = Array.from(
    new Set(tasks?.map((task) => task.assignee) || [])
  ).sort();

  const filteredTasks = tasks?.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;
    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;
    const matchesAssignee =
      assigneeFilter === "all" || task.assignee === assigneeFilter;
    return matchesSearch && matchesStatus && matchesPriority && matchesAssignee;
  });

  return (
    <>
      {/* Tasks */}
      <div className="mt-6 border-t pt-4 space-y-3">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold">Tasks</h3>
          </div>
          <div className="flex gap-2">
            {canBulkUpdateTasks(userRole) && (
              <BulkUpdateDialog
                projectId={id}
                selectedTaskIds={selectedTaskIds}
                onUpdate={() => refetch()}
                onClearSelection={() => setSelectedTaskIds([])}
              />
            )}
            {canAddTasks(userRole) && (
              <AddTaskDialog projectId={id} onTaskAdded={() => refetch()} />
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <Input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-[250px] bg-slate-50"
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full md:w-[150px] bg-slate-50">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Todo">Todo</SelectItem>
              <SelectItem value="InProgress">In Progress</SelectItem>
              <SelectItem value="Done">Done</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-full md:w-[150px] bg-slate-50">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="High">High</SelectItem>
            </SelectContent>
          </Select>
          <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
            <SelectTrigger className="w-full md:w-[180px] bg-slate-50">
              <SelectValue placeholder="Assignee" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Assignees</SelectItem>
              {uniqueAssignees.map((assignee) => (
                <SelectItem key={assignee} value={assignee}>
                  {assignee}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isTasksLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-8 bg-slate-100 rounded-md animate-pulse"
              />
            ))}
          </div>
        ) : isTasksError ? (
          <p className="text-sm text-red-600">
            {tasksError?.message || "Failed to load tasks"}
          </p>
        ) : !filteredTasks || filteredTasks.length === 0 ? (
          <p className="text-sm text-gray-500">
            No tasks found matching your filters.
          </p>
        ) : (
          <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50">
                  {canBulkUpdateTasks(userRole) && (
                    <TableHead className="w-[50px]">
                      <Checkbox
                        checked={
                          filteredTasks.length > 0 &&
                          selectedTaskIds.length === filteredTasks.length
                        }
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedTaskIds(filteredTasks.map((t) => t.id));
                          } else {
                            setSelectedTaskIds([]);
                          }
                        }}
                        aria-label="Select all tasks"
                      />
                    </TableHead>
                  )}
                  <TableHead className="w-[40%]">Title</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Assignee</TableHead>
                  {canEditTasks(userRole) && (
                    <TableHead className="w-[50px]">Edit</TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTasks.map((task) => (
                  <TableRow key={task.id} className="hover:bg-slate-50">
                    {canBulkUpdateTasks(userRole) && (
                      <TableCell>
                        <Checkbox
                          checked={selectedTaskIds.includes(task.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedTaskIds([...selectedTaskIds, task.id]);
                            } else {
                              setSelectedTaskIds(
                                selectedTaskIds.filter((id) => id !== task.id)
                              );
                            }
                          }}
                          aria-label={`Select ${task.title}`}
                        />
                      </TableCell>
                    )}
                    <TableCell className="font-medium">{task.title}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium bg-slate-100 text-slate-700">
                        {task.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                          task.priority === "High"
                            ? "bg-red-50 text-red-700 border border-red-100"
                            : task.priority === "Medium"
                            ? "bg-amber-50 text-amber-700 border border-amber-100"
                            : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                        }`}
                      >
                        {task.priority}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-xs text-gray-700">
                        {task.assignee}
                      </span>
                    </TableCell>
                    {canEditTasks(userRole) && (
                      <TableCell>
                        <EditTaskDialog
                          projectId={id}
                          task={task}
                          onTaskUpdated={() => refetch()}
                        />
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </>
  );
};

export default TasksTable;
